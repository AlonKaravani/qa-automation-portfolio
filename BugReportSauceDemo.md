# Bug Report - SauceDemo Checkout

## Title: Last name field on the Checkout page does not accept typing - purchase cannot be completed.

## Environment

-Site: SauceDemo
-User: problem_user

## Steps to reproduce: 

1. Log in as problem_user
2. Add Sauce Labs Backpack to the cart
3. Open the cart and click Checkout
4. Enter first name: Alon
5. Try to enter last name - the field does not accept typing
6. Enter postal code: 111111
7. Click continue

## Expected result: All user details(first name, last name, postal code) are accepted, and clicking Continue moves to the next step.

## Actual result: The Last name field does not accept typing. It sends the typing back to the First name field, only the last letter is saved and the Last name stays empty. Clicking Continue shows a red error: Last name is required.

## Severity - Very high: If a purchase cannot be completed, the site is not usable at all.

## Priority - Very high: This must be fixed so the site will work properly and people would buy products that will bring money to the company.

## Other findings from exploration:

- A dog image on all 6 products.
- Add to cart works on only 3 of 6 products.
- Sorting does not respond.
- Remove button does not work on Homepage.
- Product pages open othe products at other prices, and one opens Item not found with a cart counter showing 1 whilwe the cart is empty.