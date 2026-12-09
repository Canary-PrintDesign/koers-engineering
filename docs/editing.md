# Editing the Koers website

1. Open `/admin/` on the site you want to edit. Use `https://staging.koers-eng.com/admin/` for practice.
2. Select **Sign in with GitHub** and use your own GitHub account. Authorize the Koers app if GitHub asks.
3. For a portfolio entry, open **Projects**, then select an existing project or create a new one. Enter a title and description, pick one or more categories, upload a photo and describe the photo in **Photo alt text**. Add the client, location, completion year and cost when available.
4. For a basic page edit, open **Pages**, then choose **About**, **Contact**, or **Careers**. Contact details also appear in the site footer.
5. Select **Save** to publish, then open the public page after the site rebuilds. For a new project, visit **Projects** and select its category to check that it appears.

## Creating a job posting or standalone page

- In **Job Postings**, select **New**, enter the job title and posting details, and select **Save**. Set **Status** to **Active** to show the posting on Careers. To remove it from the list, set **Status** to **Inactive** and save. The posting will remain available through its direct URL.
- In **Site Pages**, select **New**, add a title and content, and select **Save**. The new page lives under `/pages/`. Copy its URL from the CMS preview link after the build, or add a link to it in another editable page.

## Correcting or restoring an edit

For a small correction, edit the entry again and publish. To restore an earlier version, ask the site administrator to revert the relevant content commit in GitHub and confirm that the new deployment succeeds.
