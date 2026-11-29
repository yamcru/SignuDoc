import assert from "node:assert/strict";
import { test } from "node:test";

import {
  DEFAULT_PRODUCT_NAME,
  HOSTED_BRANDING,
  PRODUCT_NAME,
  resolveProductName,
} from "./branding.ts";

test("the product is ClarityOS Documents unless the build names it", () => {
  assert.equal(DEFAULT_PRODUCT_NAME, "ClarityOS Documents");
  assert.equal(resolveProductName(undefined), "ClarityOS Documents");
  assert.equal(resolveProductName("   "), "ClarityOS Documents");
  assert.equal(resolveProductName("  Acme Sign "), "Acme Sign");
  assert.equal(resolveProductName("x".repeat(200)).length, 80);
});

test("the hosted service goes by the product name", () => {
  assert.equal(HOSTED_BRANDING.productName, PRODUCT_NAME);
});
