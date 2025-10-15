# Google Apps Script to Search for Text in a Google Doc and Send an Email

This script searches for a specific text in a Google Document and sends an email notification if the text is found.

## How to Use

### 1. Create a new Google Apps Script Project

1.  Go to the [Google Apps Script dashboard](https://script.google.com/home).
2.  Click on **New project**.

### 2. Paste the Code

1.  Copy the code from the `Code.gs` file.
2.  Paste the code into the `Code.gs` file in your new Google Apps Script project.
3.  Click on the **Save project** icon.

### 3. Configure the Script

1.  In the `runExample` function, replace the placeholder values with your actual data:
    *   `documentId`: The ID of your Google Document. You can find this in the URL of your document. For example, in the URL `https://docs.google.com/document/d/18DYliproDKQNGkb9ZRryF2kYeIju8Fs2XRwPC477cKE/edit`, the document ID is `18DYliproDKQNGkb9ZRryF2kYeIju8Fs2XRwPC477cKE`.
    *   `searchText`: The text you want to search for in the document.
    *   `recipientEmail`: The email address where you want to receive the notification.

### 4. Run the Script

1.  Select the `runExample` function from the function dropdown menu in the toolbar.
2.  Click the **Run** button.

### 5. Authorize the Script

The first time you run the script, you will be prompted to authorize it to access your Google Docs and Gmail.

1.  Click on **Review permissions**.
2.  Choose your Google account.
3.  You might see a "This app isn't verified" screen. If so, click on **Advanced** and then **Go to ... (unsafe)**.
4.  Review the permissions and click **Allow**.

The script will now run and send an email if the specified text is found in the document. You can check the execution log in the Apps Script editor to see the status of the script.
