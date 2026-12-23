# Stack Overflow Question 78288324

- Question ID: 78288324
- Title: Failed to resolve component: google-pay-button
- URL: https://stackoverflow.com/questions/78288324/failed-to-resolve-component-google-pay-button
- Question author: user24059324
- Answer author: rozsazoltan
- Answer count: 1
- Saved at (UTC): 2026-12-22T17:00:45.419Z
- Source: https://stackoverflow.com/users/rozsazoltan?tab=answers&sort=votes

## Question Markdown

I am trying to payment integration via GooglePay in Vue.js using google-pay-button. But i am getting warning:
> Failed to resolve component: google-pay-button

```html
<google-pay-button
  environment="TEST"
  v-bind:button-type="buttonType"
  v-bind:button-color="buttonColor"
  v-bind:existing-payment-method-required="existingPaymentMethodRequired"
  v-bind:paymentRequest.prop="{
    apiVersion: paymentRequest.apiVersion,
    apiVersionMinor: paymentRequest.apiVersionMinor,
    allowedPaymentMethods: paymentRequest.allowedPaymentMethods,
    merchantInfo: paymentRequest.merchantInfo,
    transactionInfo: transactionInfo,
    callbackIntents: callbackIntents,
  }"
  v-on:loadpaymentdata="onLoadPaymentData"
  v-on:error="onError"
  v-bind:onPaymentAuthorized.prop="onPaymentDataAuthorized">
</google-pay-button>

<script>
import "@google-pay/button-element";
export default {
  ...
}
</script>
```

I am expecting there should be show Google Pay button, but it's showing warning.
