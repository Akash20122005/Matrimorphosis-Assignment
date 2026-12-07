import {
  Component,
  OnInit,
  OnDestroy,
  ChangeDetectorRef,
  inject,
  computed,
  signal
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import {
  FormBuilder,
  ReactiveFormsModule,
  Validators
} from '@angular/forms';
import {
  Subject,
  of,
  takeUntil,
  catchError,
  finalize,
  switchMap
} from 'rxjs';

import { BlogService } from '../../services/blog.service';
import { AuthService } from '../../services/auth.service';
import { Comment, Post } from '../../models/blog.model';

@Component({
  selector: 'app-post-detail',
  standalone: true,
  imports: [CommonModule, RouterLink, ReactiveFormsModule],
  templateUrl: './post-detail.component.html',
  styleUrl: './post-detail.component.css'
})
export class PostDetailComponent implements OnInit, OnDestroy {
  private readonly route = inject(ActivatedRoute);
  private readonly router = inject(Router);
  private readonly blogService = inject(BlogService);
  private readonly authService = inject(AuthService);
  private readonly fb = inject(FormBuilder);
  private readonly cdr = inject(ChangeDetectorRef);
  private readonly destroy$ = new Subject<void>();

  post: Post | null = null;

  comments = signal<Comment[]>([]);
  commentsCount = computed(() => this.comments().length);

  loadingPost = true;
  loadingComments = false;
  submitting = false;
  editing = false;
  savingPost = false;

  error = '';
  commentsError = '';
  successMessage = '';

  currentUser = this.authService.currentUser;

  commentForm = this.fb.nonNullable.group({
    author: ['', [Validators.required, Validators.minLength(2)]],
    email: ['', [Validators.required, Validators.email]],
    content: ['', [Validators.required, Validators.minLength(10)]]
  });

  editForm = this.fb.nonNullable.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    content: ['', [Validators.required, Validators.minLength(10)]]
  });

  ngOnInit(): void {
    this.route.paramMap
      .pipe(
        takeUntil(this.destroy$),
        switchMap(params => {
          const postId = Number(params.get('postId'));

          this.post = null;
          this.comments.set([]);
          this.error = '';
          this.commentsError = '';
          this.successMessage = '';
          this.loadingPost = true;
          this.loadingComments = false;
          this.editing = false;

          if (!Number.isInteger(postId) || postId <= 0) {
            this.loadingPost = false;
            this.error = 'Invalid blog post ID.';
            this.cdr.detectChanges();
            return of(null);
          }

          return this.blogService.getPostById(postId).pipe(
            catchError((err: unknown) => {
              console.error('Failed to load post:', err);
              this.error = 'Failed to load the blog post. Please try again.';
              return of(null);
            }),
            finalize(() => {
              this.loadingPost = false;
              this.cdr.detectChanges();
            })
          );
        })
      )
      .subscribe({
        next: post => {
          this.post = post;

          if (!post) {
            if (!this.error) {
              this.error = 'Blog post not found.';
            }

            this.cdr.detectChanges();
            return;
          }

          this.loadComments(post.id);
          this.cdr.detectChanges();
        },
        error: (err: unknown) => {
          console.error('Unexpected post loading error:', err);
          this.error = 'An unexpected error occurred while loading the post.';
          this.loadingPost = false;
          this.cdr.detectChanges();
        }
      });
  }

  loadComments(postId: number): void {
    this.loadingComments = true;
    this.commentsError = '';

    this.blogService.getComments(postId)
      .pipe(
        takeUntil(this.destroy$),
        catchError((err: unknown) => {
          console.error('Failed to load comments:', err);
          this.commentsError = 'Failed to load comments. Please try again.';
          return of([] as Comment[]);
        }),
        finalize(() => {
          this.loadingComments = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe(comments => {
        this.comments.set(comments);

        if (this.post?.id === postId) {
          this.post = {
            ...this.post,
            commentCount: comments.length
          };
        }

        this.cdr.detectChanges();
      });
  }

  canEditPost(): boolean {
    return !!this.post &&
      this.authService.isAuthor(this.post.authorId);
  }

  startEditing(): void {
    if (!this.post || !this.canEditPost()) {
      return;
    }

    this.editForm.setValue({
      title: this.post.title,
      content: this.post.content
    });

    this.editing = true;
    this.error = '';
    this.successMessage = '';
  }

  cancelEditing(): void {
    this.editing = false;
    this.editForm.reset();
    this.error = '';
  }

  savePost(): void {
    this.error = '';
    this.successMessage = '';

    if (!this.post || !this.canEditPost()) {
      this.error = 'You are not allowed to edit this post.';
      return;
    }

    if (this.editForm.invalid) {
      this.editForm.markAllAsTouched();
      return;
    }

    const postId = this.post.id;
    this.savingPost = true;

    this.blogService.updatePost(
      postId,
      this.editForm.getRawValue()
    )
      .pipe(
        takeUntil(this.destroy$),
        catchError((err: unknown) => {
          console.error('Failed to update post:', err);
          this.error = 'Failed to update the post. Please try again.';
          return of(null);
        }),
        finalize(() => {
          this.savingPost = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe(updatedPost => {
        if (!updatedPost) {
          return;
        }

        this.post = updatedPost;
        this.editing = false;
        this.successMessage = 'Post updated successfully.';
        this.cdr.detectChanges();
      });
  }

  submitComment(): void {
    this.successMessage = '';
    this.commentsError = '';

    if (this.commentForm.invalid) {
      this.commentForm.markAllAsTouched();
      return;
    }

    if (!this.post) {
      this.commentsError = 'The blog post is unavailable.';
      return;
    }

    const postId = this.post.id;
    this.submitting = true;

    this.blogService.addComment(
      postId,
      this.commentForm.getRawValue()
    )
      .pipe(
        takeUntil(this.destroy$),
        catchError((err: unknown) => {
          console.error('Failed to submit comment:', err);
          this.commentsError = 'Failed to submit your comment. Please try again.';
          return of(null);
        }),
        finalize(() => {
          this.submitting = false;
          this.cdr.detectChanges();
        })
      )
      .subscribe(comment => {
        if (!comment) {
          return;
        }

        this.comments.update(existing => [...existing, comment]);

        if (this.post?.id === postId) {
          this.post = {
            ...this.post,
            commentCount: this.comments().length
          };
        }

        this.commentForm.reset();
        this.successMessage = 'Your comment was added successfully.';
        this.cdr.detectChanges();
      });
  }

  deletePost(): void {
    if (!this.post || !this.canEditPost()) {
      return;
    }

    const postId = this.post.id;

    this.blogService.deletePost(postId)
      .pipe(
        takeUntil(this.destroy$),
        catchError((err: unknown) => {
          console.error('Failed to delete post:', err);
          this.error = 'Failed to delete the post. Please try again.';
          return of(false);
        })
      )
      .subscribe(deleted => {
        if (deleted) {
          this.router.navigateByUrl('/');
        }
      });
  }

  loginAsPostAuthor(): void {
    if (this.post) {
      this.authService.login(
        this.post.authorId,
        this.post.author
      );
    }
  }

  logout(): void {
    this.authService.logout();
  }

  ngOnDestroy(): void {
    this.destroy$.next();
    this.destroy$.complete();
  }
}