# Blog Platform --- QA Test Report

## Project Overview

-   **Application:** BlogSpace --- Angular 21 Blog Platform
-   **Purpose:** Validate post listing, post details, comments, form
    validation, author permissions, and post editing.
-   **Test approach:** Manual functional checks in the browser during
    development.

## Test Results

  -----------------------------------------------------------------------
  Test ID           Feature           Test / Expected   Status
                                      Result            
  ----------------- ----------------- ----------------- -----------------
  TC-01             Home page         The home page     PASS --- verified
                                      displays five     during
                                      blog post cards.  development

  TC-02             Post details      Opening a post    PASS --- verified
                                      displays its      during
                                      title, author,    development
                                      content, and      
                                      comments.         

  TC-03             Comment loading   Existing comments PASS --- verified
                                      display and the   during
                                      count matches the development
                                      displayed list.   

  TC-04             Required-field    Empty comment     PASS --- verified
                    validation        fields show       during
                                      validation        development
                                      errors.           

  TC-05             Email validation  An invalid email  PASS --- verified
                                      address is        during
                                      rejected.         development

  TC-06             Comment length    Comment content   PASS --- verified
                    validation        shorter than 10   during
                                      characters is     development
                                      rejected.         

  TC-07             Add comment       A valid comment   PASS --- verified
                                      appears, the      during
                                      tested count      development
                                      increases from 5  
                                      to 6, and the     
                                      form resets.      

  TC-08             Author            Edit/Delete       Recheck after
                    permissions       controls should   cleanup
                                      only appear when  
                                      the signed-in     
                                      user's ID matches 
                                      the post author's 
                                      ID.               

  TC-09             Edit post         Author edits the  User reported
                                      title/content and completing
                                      saves the         edit-feature
                                      changes.          checks; verify
                                                        individual
                                                        outcomes before
                                                        submission

  TC-10             Cancel edit       Cancel closes the Recheck after
                                      form without      cleanup
                                      saving unsaved    
                                      values.           

  TC-11             Edit validation   Empty/too-short   Recheck after
                                      title and         cleanup
                                      too-short content 
                                      are rejected.     

  TC-12             Delete post       Author can delete Recheck after
                                      a post and return cleanup
                                      to the home page. 

  TC-13             Logout            After logout,     Recheck after
                    permissions       author-only       cleanup
                                      controls are      
                                      hidden.           

  TC-14             Error handling    Loading and       Error paths
                                      submission        implemented;
                                      failures show     failure scenario
                                      user-facing error should be tested
                                      messages.         

  TC-15             Final build       Temporary         Verify before
                                      diagnostics are   submission
                                      removed and the   
                                      application       
                                      compiles without  
                                      errors.           
  -----------------------------------------------------------------------

## Defects Addressed During Development

-   Improved post loading and change detection so the post list and
    detail view render reliably.
-   Added loading-state updates and error handling for post and comment
    requests.
-   Added reactive-form validation for comment name, email, and content.
-   Updated the comment list and count after successful submission.
-   Added an author-permission check for post actions.
-   Added post-update service logic and an edit form with save/cancel
    behavior.
-   Added Angular Router navigation after successful deletion.

## Notes and Limitations

-   The current `BlogService` stores data in memory. Edits, comments,
    and deletions may reset after a full page refresh or application
    restart.
-   The demo login action is for development/testing only, not
    production authentication.
-   This report records the checks known from the work completed so far.
    Verify items marked for recheck in the final build before
    submission.

## Final Sign-off Checklist

-   [ ] Remove temporary debug markup and debug-only CSS.
-   [ ] Run the application and confirm there are no compile errors.
-   [ ] Recheck author and non-author permissions.
-   [ ] Recheck edit/save/cancel/validation and delete behavior.
-   [ ] Include both reports and source code in the submission ZIP.
