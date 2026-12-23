# Stack Overflow Question 79260786 — Answers

- Question ID: 79260786
- Question title: How to check status of uploaded inventory JSON to Amazon via (selling-partner-api sdk)
- Question URL: https://stackoverflow.com/questions/79260786/how-to-check-status-of-uploaded-inventory-json-to-amazon-via-selling-partner-ap
- Question author: wharfdale
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Answer 1 of 1

- Answer ID: 79280342
- Answer author: rozsazoltan
- Answer URL: https://stackoverflow.com/questions/79260786/how-to-check-status-of-uploaded-inventory-json-to-amazon-via-selling-partner-ap/79280342#79280342
- Question author: wharfdale

### Answer Markdown

The Data uploaded using _Selling Partner API PHP SDK_ can be tracked through _Amazon Feeds API_. The status of the processing of the upload can be checked using the `feedDocumentId` received after uploading.

### Uploading a Feed

The SDK is being used to send the inventory data in JSON format.
This process uploads the file correctly to Amazon's system and returns a `feedDocumentId`.

### Checking Feed Status

After calling `createFeed`, Amazon generates a processing ID, such as `feedId`. 
You can query this ID using the `getFeed` method to check the processing status. Based on the status (`DONE`, `CANCELLED`, or `DONE_FAILED`), you will know whether the feed processing was successful or if there were problems.

### Additional Notes

The output of processing would, if the status is `DONE`, be made available via a file attached to the `resultFeedDocumentId`. You are able to download that file and investigate any errors or confirmations related to data processed.

- [Amazon Feeds API](https://developer-docs.amazon.com/sp-api/docs/feeds-api-v2021-06-30-reference) - Amazon Dev Docs
- [amzn/selling-partner-api-models: JSON Schemas](https://github.com/amzn/selling-partner-api-models/tree/main/schemas) - GitHub

```php
$createFeedResponse = $feedsApi->createFeed($createFeedSpecification);
$feedId = $createFeedResponse->dto()->feedId;

// Poll feed processing status
do {
    sleep(30);

    $feedResponse = $feedsApi->getFeed($feedId);
    $feedProcessingStatus = $feedResponse->dto()->processingStatus;

    echo "Feed Status: $feedProcessingStatus\n";
} while (in_array($feedProcessingStatus, ['DONE', 'CANCELLED', 'DONE_FAILED']));

// Handle results if status is DONE
if ($feedProcessingStatus === 'DONE') {
    $resultDocumentId = $feedResponse->dto()->resultFeedDocumentId;
    $resultDocument = $feedsApi->getFeedDocument($resultDocumentId);
    $resultUrl = $resultDocument->dto()->url;

    // ...
} elseif ($feedProcessingStatus === 'DONE_FAILED') {
    // ...
} elseif ($feedProcessingStatus === 'CANCELLED') {
    // ...
}
```
