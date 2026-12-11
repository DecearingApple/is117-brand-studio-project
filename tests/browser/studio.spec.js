import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

test("negative: choosing no size explains the problem and keeps the bag empty", async ({
  page,
}) => {
  await page.goto("/");
  await page
    .getByRole("button", { name: "Add to demo bag", exact: true })
    .click();
  await expect(page.locator("#size-error")).toBeVisible();
  await expect(page.locator("#size-error")).not.toBeEmpty();
  await expect(page.locator("#bag-count")).toHaveText("0");
});

test("positive: a shopper can choose sizes, add items, and empty the demo bag", async ({
  page,
}) => {
  await page.goto("/");
  await page.locator('input[name="size"][value="M"]').check();
  await page
    .getByRole("button", { name: "Add to demo bag", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("1");
  await expect(page.locator("#bag-status")).toContainText("M");
  await page.locator('input[name="size"][value="L"]').check();
  await page
    .getByRole("button", { name: "Add to demo bag", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("2");
  await page
    .getByRole("button", { name: "Empty demo bag", exact: true })
    .click();
  await expect(page.locator("#bag-count")).toHaveText("0");
  await page.reload();
  await expect(page.locator("#bag-count")).toHaveText("0");
});

test("Version B leads with purchase details and keeps the product story available", async ({
  page,
}) => {
  await page.goto("/?version=everyday");
  await expect(page).toHaveTitle("MASSIV shirt — everyday product-first");
  await expect(page.locator(".product-color")).toContainText("White");
  const imageBounds = await page.locator(".product-visual").boundingBox();
  const detailBounds = await page.locator(".product-information").boundingBox();
  expect(imageBounds).not.toBeNull();
  expect(detailBounds).not.toBeNull();
  expect(detailBounds.x + detailBounds.width).toBeLessThan(imageBounds.x);
  await expect(page.locator(".product-section > :first-child")).toHaveClass(
    "product-information",
  );
  await expect(
    page.getByRole("link", { name: "B / Price-and-size first" }),
  ).toHaveAttribute("aria-current", "page");
  await expect(page.locator("#product-description")).toContainText(
    "Fictional demo price: $28 USD",
  );
  await expect(page.locator("#product-description")).toContainText(
    "Demo sizes S, M, L, and XL",
  );
  await expect(page.locator("#quick-product-facts")).toBeHidden();

  const sectionOrder = await page
    .locator(".product-information")
    .evaluate((element) =>
      Array.from(element.children).map((child) => child.id),
    );
  expect(sectionOrder.indexOf("purchase-panel")).toBeLessThan(
    sectionOrder.indexOf("product-story"),
  );

  await page.setViewportSize({ width: 375, height: 812 });
  const mobileImage = await page.locator(".product-visual").boundingBox();
  const mobileDetails = await page
    .locator(".product-information")
    .boundingBox();
  expect(mobileImage).not.toBeNull();
  expect(mobileDetails).not.toBeNull();
  expect(mobileDetails.y + mobileDetails.height).toBeLessThan(mobileImage.y);
});

test("checkout validates choices and saves the correct order through reload", async ({
  page,
}) => {
  await page.goto("/?version=everyday");
  await expect(page.locator("#place-order")).toBeDisabled();

  for (const size of ["M", "M", "L"]) {
    await page.locator(`input[name="size"][value="${size}"]`).check();
    await page
      .getByRole("button", { name: "Add to demo bag", exact: true })
      .click();
  }
  await expect(page.locator("#bag-count")).toHaveText("3");
  await expect(page.locator("#cart-total")).toHaveText("$84.00");
  await page.getByRole("button", { name: "Remove one size M" }).click();
  await expect(page.locator("#bag-count")).toHaveText("2");
  await expect(page.locator("#cart-total")).toHaveText("$56.00");

  await page.getByRole("button", { name: "Place demo order" }).click();
  await expect(page.locator("#checkout-error")).toContainText(
    "Choose a demo pickup or delivery scenario",
  );
  await expect
    .poll(() =>
      page.evaluate(() => localStorage.getItem("massiv-demo-orders-v1")),
    )
    .toBeNull();

  await page.locator('input[name="fulfillment"][value="pickup"]').check();
  await page.getByRole("button", { name: "Place demo order" }).click();
  await expect(page.locator("#checkout-error")).toContainText(
    "Confirm that this is a fictional demo order",
  );
  await page.locator("#demo-confirmation").check();
  await page.getByRole("button", { name: "Place demo order" }).click();

  await expect(page.locator("#order-confirmation")).toBeVisible();
  const reference = await page.locator("#order-reference").textContent();
  expect(reference).toMatch(/^MSV-[A-F0-9]{8}$/);
  await expect(page.locator("#order-total")).toHaveText("$56.00");
  await expect(page.locator("#order-history-list")).toContainText(reference);
  await expect(page.locator("#order-history-list")).toContainText("$56.00");
  await expect(page.locator("#order-history-list")).toContainText(
    "M × 1, L × 1",
  );

  await page.reload();
  await expect(page.locator("#order-history-list")).toContainText(reference);
  await expect(page.locator("#order-history-list")).toContainText("$56.00");
  await expect(page.locator("#bag-count")).toHaveText("0");
});

test("Version A shows price and demo sizes at a glance while retaining its outdoor story", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/?version=summer");
  await expect(page).toHaveTitle(
    "MASSIV shirt — outdoor-summer with quick details",
  );
  await expect(
    page.getByRole("link", { name: "A / Outdoor story + quick details" }),
  ).toHaveAttribute("aria-current", "page");
  const quickFacts = page.locator("#quick-product-facts");
  await expect(quickFacts).toContainText("$28");
  await expect(quickFacts).toContainText("Sizes in this demo: S, M, L, and XL");
  await expect(quickFacts).toBeInViewport();
  await expect(page.locator("#product-description")).toContainText(
    "summer plans",
  );

  const sectionOrder = await page
    .locator(".product-information")
    .evaluate((element) =>
      Array.from(element.children).map((child) => child.id),
    );
  expect(sectionOrder.indexOf("product-story")).toBeLessThan(
    sectionOrder.indexOf("purchase-panel"),
  );
  const imageBounds = await page.locator(".product-visual").boundingBox();
  const detailBounds = await page.locator(".product-information").boundingBox();
  expect(imageBounds).not.toBeNull();
  expect(detailBounds).not.toBeNull();
  expect(imageBounds.y + imageBounds.height).toBeLessThan(detailBounds.y);
});

test("Version A saves the fake pickup reference and total through reload", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/?version=summer");
  await page.getByRole("radio", { name: "M", exact: true }).check();
  await page
    .getByRole("button", { name: "Add to demo bag", exact: true })
    .click();
  await page.getByRole("radio", { name: "Pickup simulation" }).check();
  await page
    .getByRole("checkbox", {
      name: "I understand this is a fictional demo order.",
    })
    .check();
  await page.getByRole("button", { name: "Place demo order" }).click();

  const reference = await page.locator("#order-reference").textContent();
  expect(reference).toMatch(/^MSV-[A-F0-9]{8}$/);
  await expect(page.locator("#order-total")).toHaveText("$28.00");

  await page.reload();
  await expect(page.locator("#order-history-list")).toContainText(reference);
  await expect(page.locator("#order-history-list")).toContainText("$28.00");
});

test("keyboard: the skip link reaches main and the size controls work without a mouse", async ({
  page,
}) => {
  await page.goto("/");
  await page.keyboard.press("Tab");
  const skip = page.getByRole("link", { name: /skip/i });
  await expect(skip).toBeFocused();
  await page.keyboard.press("Enter");
  // Focus a native radio, then use its real keyboard behavior and the next control.
  await page.locator('input[name="size"][value="S"]').focus();
  await page.keyboard.press("Space");
  await page.keyboard.press("ArrowRight");
  await expect(page.locator('input[name="size"][value="M"]')).toBeChecked();
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("button", { name: "Add to demo bag", exact: true }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("#bag-count")).toHaveText("1");
});

test("direction previews keep content constant and visual treatments distinct", async ({
  page,
}) => {
  await page.goto("/explorations/brand-001-directions.html");

  const copy = await page
    .locator(".hero-copy")
    .evaluateAll((columns) =>
      columns.map((column) =>
        Array.from(
          column.querySelectorAll(
            ".hero-kicker, h3, .hero-support, .preview-action",
          ),
        ).map((element) => element.textContent.trim()),
      ),
    );
  expect(copy[0]).toEqual(copy[1]);

  const images = await page.locator(".hero-image img").evaluateAll((elements) =>
    elements.map((image) => ({
      src: image.getAttribute("src"),
      loaded: image.complete && image.naturalWidth > 0,
    })),
  );
  expect(images[0].src).toBe(images[1].src);
  expect(images.every((image) => image.loaded)).toBe(true);

  const treatment = await page
    .locator(
      ".direction-modernist .hero-copy h3, .direction-postmodernist .hero-copy h3",
    )
    .evaluateAll((elements) =>
      elements.map((element) => getComputedStyle(element).fontFamily),
    );
  expect(treatment[0]).not.toBe(treatment[1]);

  const shirtBackgroundAlpha = await page
    .locator(".direction-modernist .hero-image img")
    .evaluate((image) => {
      const canvas = document.createElement("canvas");
      canvas.width = image.naturalWidth;
      canvas.height = image.naturalHeight;
      const context = canvas.getContext("2d");
      if (!context) {
        throw new Error("Unable to inspect the shirt illustration.");
      }
      context.drawImage(image, 0, 0);
      return context.getImageData(0, 0, 1, 1).data[3];
    });
  expect(shirtBackgroundAlpha).toBe(0);
});

test("research page compares three dated apparel sources and audience hypotheses", async ({
  page,
}) => {
  await page.goto("/research.html");
  await expect(
    page.getByRole("heading", { name: "One primary, one alternative." }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Outdoor summer plans" }),
  ).toBeVisible();
  await expect(
    page.getByRole("heading", { name: "Value for everyday wear" }),
  ).toBeVisible();
  await expect(page.locator("time[datetime='2026-11-30']")).toHaveCount(3);
  await expect(
    page.getByRole("link", { name: "Women’s Crew Neck T-Shirt" }),
  ).toHaveAttribute(
    "href",
    "https://www.uniqlo.com/us/en/products/E424873-000/00?colorDisplayCode=74&sizeDisplayCode=003",
  );
  await expect(
    page.getByRole("link", { name: "EveryWear Crew-Neck Graphic T-Shirt" }),
  ).toHaveAttribute(
    "href",
    "https://oldnavy.gap.com/browse/product.do?pid=916025062&vid=1&pcid=1185233&cid=1185233&nav=meganav%3AWomen%3A%3A",
  );
  await expect(
    page.getByRole("link", { name: "Essential T-Shirt" }),
  ).toHaveAttribute(
    "href",
    "https://www.levi.com/US/en_US/clothing/men/shirts/essential-t-shirt/p/005GZ0001",
  );
  await expect(
    page.getByText("A short-sleeve tee avoids an extra layer on a hot day."),
  ).toBeVisible();
});

for (const route of [
  "/",
  "/?version=everyday",
  "/styleguide.html",
  "/studio.html",
  "/research.html",
]) {
  test(`page integrity and automated accessibility: ${route}`, async ({
    page,
  }) => {
    const failures = [];
    page.on("pageerror", (error) => failures.push(error.message));
    page.on("response", (response) => {
      if (
        response.url().startsWith("http://127.0.0.1:5174") &&
        response.status() >= 400
      ) {
        failures.push(`${response.status()} ${response.url()}`);
      }
    });
    await page.goto(route);
    await expect(page.getByRole("main")).toBeVisible();
    const brokenImages = await page
      .locator("img")
      .evaluateAll((images) =>
        images
          .filter((image) => !image.complete || image.naturalWidth === 0)
          .map((image) => image.src),
      );
    expect(brokenImages).toEqual([]);
    const links = await page
      .locator("a[href]")
      .evaluateAll((anchors) =>
        anchors.map((anchor) => anchor.getAttribute("href")),
      );
    for (const href of links) {
      if (href.startsWith("#")) {
        expect(
          await page.locator(`[id="${href.slice(1)}"]`).count(),
          href,
        ).toBeGreaterThan(0);
      } else if (!/^(https?:|mailto:)/.test(href)) {
        const response = await page.request.get(new URL(href, page.url()).href);
        expect(response.ok(), href).toBeTruthy();
      }
    }
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21aa"])
      .analyze();
    expect(results.violations).toEqual([]);
    expect(failures).toEqual([]);
  });

  test(`narrow screen: readable page without horizontal overflow ${route}`, async ({
    page,
  }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(route);
    expect(
      await page.evaluate(
        () => document.documentElement.scrollWidth <= window.innerWidth,
      ),
    ).toBeTruthy();
    await expect(page.getByRole("main")).toBeVisible();
  });
}
