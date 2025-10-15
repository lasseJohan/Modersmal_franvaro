/**
 * Searches for a specific text in a Google Document and sends an email if found.
 *
 * @param {string} documentId The ID of the Google Document to search in.
 * @param {string} searchText The text to search for in the document.
 * @param {string} recipientEmail The email address to send a notification to if the text is found.
 */
function searchAndSendEmail(documentId, searchText, recipientEmail) {
  try {
    // Open the Google Document by its ID
    var doc = DocumentApp.openById(documentId);
    var body = doc.getBody();
    var text = body.getText();

    // Search for the specific text
    if (text.indexOf(searchText) !== -1) {
      // If the text is found, send an email
      var subject = "Text '" + searchText + "' found in your Google Doc";
      var message = "The text '" + searchText + "' was found in the document: " + doc.getUrl();
      GmailApp.sendEmail(recipientEmail, subject, message);
      Logger.log("Email sent to " + recipientEmail);
    } else {
      Logger.log("Text '" + searchText + "' not found in the document.");
    }
  } catch (e) {
    Logger.log("Error: " + e.toString());
  }
}

// Example usage:
// To use this script, you need to manually run the `searchAndSendEmail` function.
// You will be prompted to enter the documentId, searchText, and recipientEmail.
// Alternatively, you can create another function to call `searchAndSendEmail` with predefined values.
function runExample() {
  var documentId = "18DYliproDKQNGkb9ZRryF2kYeIju8Fs2XRwPC477cKE"; // Replace with your document ID
  var searchText = "your_search_text"; // Replace with the text you want to search for
  var recipientEmail = "your_email@example.com"; // Replace with the recipient's email address
  searchAndSendEmail(documentId, searchText, recipientEmail);
}
