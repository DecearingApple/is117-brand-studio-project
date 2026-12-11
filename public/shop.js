"use strict";

(() => {
  const form = document.querySelector("#product-form");
  if (!form) return;

  const checkoutForm = document.querySelector("#checkout-form");
  const sizeError = document.querySelector("#size-error");
  const bagCount = document.querySelector("#bag-count");
  const bagStatus = document.querySelector("#bag-status");
  const bagItems = document.querySelector("#bag-items");
  const cartTotal = document.querySelector("#cart-total");
  const clearBag = document.querySelector("#clear-bag");
  const placeOrder = document.querySelector("#place-order");
  const checkoutError = document.querySelector("#checkout-error");
  const checkoutStatus = document.querySelector("#checkout-status");
  const fulfillmentOptions = document.querySelector("#fulfillment-options");
  const demoConfirmation = document.querySelector("#demo-confirmation");
  const orderConfirmation = document.querySelector("#order-confirmation");
  const orderReference = document.querySelector("#order-reference");
  const orderTotal = document.querySelector("#order-total");
  const historyStatus = document.querySelector("#history-status");
  const orderHistoryList = document.querySelector("#order-history-list");
  const clearHistory = document.querySelector("#clear-history");
  const sizes = ["S", "M", "L", "XL"];
  const itemPriceCents = 2800;
  const storageKey = "massiv-demo-orders-v1";
  const money = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  });
  const cart = new Map();
  let orders = [];
  let storageAvailable = true;
  let historyReadable = true;

  class SavedHistoryError extends Error {
    constructor(message, storageBlocked = false) {
      super(message);
      this.storageBlocked = storageBlocked;
    }
  }

  const version =
    new URLSearchParams(window.location.search).get("version") === "everyday"
      ? "everyday"
      : "summer";

  const versionDetails = {
    summer: {
      title: "MASSIV shirt — outdoor-summer with quick details",
      description:
        "Version A keeps its outdoor-summer story while showing the fictional $28 price and demo sizes at a glance.",
      context: "Summer basics / plain and ready",
      announcement:
        "A plain tee for park breaks, summer errands, and easy days outside.",
      imageCaption: "One shirt. Ready for the warmest plan.",
      intro: "A straightforward tee for warm days and easy plans.",
      productDescription:
        "Purposefully simple. A plain, short-sleeved tee for summer plans, from a quick park walk to a casual meet-up with friends.",
    },
    everyday: {
      title: "MASSIV shirt — everyday product-first",
      description:
        "Version B puts the fictional $28 price and demo sizes before the product image and summer story.",
      context: "Everyday basics / details first",
      announcement:
        "One plain white shirt, with the fictional price and demo sizes up front.",
      imageCaption: "Plain white. Price and sizes up front.",
      intro: "A plain white short-sleeve tee, with essentials up front.",
      productDescription:
        "Fictional demo price: $28 USD. Demo sizes S, M, L, and XL are available in this prototype; stock is not tracked.",
    },
  };

  const detail = versionDetails[version];
  document.querySelector("#quick-product-facts").hidden = version !== "summer";
  document.body.dataset.storeVersion = version;
  document.title = detail.title;
  document.querySelector("#version-description").textContent =
    detail.description;
  document.querySelector("#product-context").textContent = detail.context;
  document.querySelector("#announcement-copy").textContent =
    detail.announcement;
  document.querySelector("#image-caption-copy").textContent =
    detail.imageCaption;
  document.querySelector("#product-intro").textContent = detail.intro;
  document.querySelector("#product-description").textContent =
    detail.productDescription;

  document.querySelectorAll("[data-version-choice]").forEach((link) => {
    if (link.dataset.versionChoice === version) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });

  const productInformation = document.querySelector(".product-information");
  const productVisual = document.querySelector(".product-visual");
  const productStory = document.querySelector("#product-story");
  const purchasePanel = document.querySelector("#purchase-panel");
  if (version === "everyday") {
    productVisual.before(productInformation);
    productInformation.insertBefore(purchasePanel, productStory);
  }

  const cartQuantity = () =>
    [...cart.values()].reduce((total, quantity) => total + quantity, 0);

  const renderBag = () => {
    const quantity = cartQuantity();
    bagCount.textContent = String(quantity);
    cartTotal.textContent = money.format((quantity * itemPriceCents) / 100);
    clearBag.disabled = quantity === 0;
    placeOrder.disabled =
      quantity === 0 || !storageAvailable || !historyReadable;
    bagItems.replaceChildren();

    sizes.forEach((size) => {
      const sizeQuantity = cart.get(size) ?? 0;
      if (!sizeQuantity) return;

      const item = document.createElement("li");
      item.className = "bag-item";

      const description = document.createElement("p");
      description.textContent = `White T-shirt · Size ${size} · ${money.format(
        (sizeQuantity * itemPriceCents) / 100,
      )}`;

      const controls = document.createElement("div");
      controls.className = "quantity-controls";

      const removeButton = document.createElement("button");
      removeButton.type = "button";
      removeButton.dataset.size = size;
      removeButton.dataset.quantityChange = "-1";
      removeButton.setAttribute("aria-label", `Remove one size ${size}`);
      removeButton.textContent = "-";

      const quantityLabel = document.createElement("span");
      quantityLabel.textContent = String(sizeQuantity);
      quantityLabel.setAttribute("aria-label", `Quantity ${sizeQuantity}`);

      const addButton = document.createElement("button");
      addButton.type = "button";
      addButton.dataset.size = size;
      addButton.dataset.quantityChange = "1";
      addButton.setAttribute("aria-label", `Add one size ${size}`);
      addButton.textContent = "+";

      controls.append(removeButton, quantityLabel, addButton);
      item.append(description, controls);
      bagItems.append(item);
    });
  };

  const isStoredOrder = (order) => {
    if (
      !order ||
      typeof order !== "object" ||
      typeof order.reference !== "string" ||
      typeof order.createdAt !== "string" ||
      Number.isNaN(Date.parse(order.createdAt)) ||
      !["pickup", "delivery"].includes(order.fulfillment) ||
      !Array.isArray(order.items) ||
      order.items.length === 0 ||
      !Number.isSafeInteger(order.totalCents)
    ) {
      return false;
    }

    const validItems = order.items.every(
      (item) =>
        item &&
        sizes.includes(item.size) &&
        Number.isSafeInteger(item.quantity) &&
        item.quantity > 0,
    );
    if (!validItems) return false;

    const expectedTotal = order.items.reduce(
      (total, item) => total + item.quantity * itemPriceCents,
      0,
    );
    return order.totalCents === expectedTotal;
  };

  const readOrders = () => {
    let saved;
    try {
      saved = window.localStorage.getItem(storageKey);
    } catch (error) {
      if (error instanceof DOMException) {
        throw new SavedHistoryError(
          "This browser blocked local storage, so demo orders cannot be saved.",
          true,
        );
      }
      throw error;
    }

    if (!saved) return [];

    let parsed;
    try {
      parsed = JSON.parse(saved);
    } catch (error) {
      if (error instanceof SyntaxError) {
        throw new SavedHistoryError(
          "Saved demo history could not be read. Clear it to start again.",
        );
      }
      throw error;
    }

    if (!Array.isArray(parsed) || !parsed.every(isStoredOrder)) {
      throw new SavedHistoryError(
        "Saved demo history has an invalid format. Clear it to start again.",
      );
    }
    return parsed;
  };

  const renderHistory = () => {
    orderHistoryList.replaceChildren();
    clearHistory.disabled =
      !storageAvailable || (orders.length === 0 && historyReadable);

    if (!storageAvailable) {
      historyStatus.textContent =
        "Saved history is unavailable; this demo cannot confirm an order.";
      return;
    }

    if (!historyReadable) {
      historyStatus.textContent =
        "Saved history cannot be read. Clear it to start again.";
      return;
    }

    if (orders.length === 0) {
      historyStatus.textContent = "No saved demo orders yet.";
      return;
    }

    historyStatus.textContent = `${orders.length} saved demo ${
      orders.length === 1 ? "order" : "orders"
    }.`;
    orders.forEach((order) => {
      const item = document.createElement("li");
      const orderItems = order.items
        .map((entry) => `${entry.size} × ${entry.quantity}`)
        .join(", ");
      const scenario =
        order.fulfillment === "pickup"
          ? "Pickup simulation"
          : "Delivery simulation";
      item.textContent = `${order.reference} · ${money.format(
        order.totalCents / 100,
      )} · ${orderItems} · ${scenario} · ${new Date(
        order.createdAt,
      ).toLocaleString()}`;
      orderHistoryList.append(item);
    });
  };

  const saveOrders = (nextOrders) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify(nextOrders));
    } catch (error) {
      if (error instanceof DOMException) {
        storageAvailable = false;
        checkoutStatus.textContent =
          "The demo order was not saved. Browser storage is unavailable.";
        renderBag();
        renderHistory();
        return false;
      }
      throw error;
    }
    return true;
  };

  const showCheckoutError = (message) => {
    checkoutError.textContent = message;
    checkoutError.hidden = false;
  };

  const clearCheckoutError = () => {
    checkoutError.hidden = true;
    fulfillmentOptions.removeAttribute("aria-invalid");
    demoConfirmation.removeAttribute("aria-invalid");
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  };

  try {
    orders = readOrders();
  } catch (error) {
    if (error instanceof SavedHistoryError) {
      storageAvailable = !error.storageBlocked;
      historyReadable = false;
      checkoutStatus.textContent = error.message;
    } else {
      throw error;
    }
  }

  renderBag();
  renderHistory();

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const selected = form.querySelector('input[name="size"]:checked');
    if (!selected || !sizes.includes(selected.value)) {
      sizeError.hidden = false;
      form.querySelectorAll('input[name="size"]').forEach((input) => {
        input.setAttribute("aria-invalid", "true");
      });
      form.querySelector('input[name="size"]').focus();
      return;
    }

    sizeError.hidden = true;
    const nextQuantity = (cart.get(selected.value) ?? 0) + 1;
    cart.set(selected.value, nextQuantity);
    renderBag();
    const itemWord = cartQuantity() === 1 ? "item" : "items";
    bagStatus.textContent = `Added a white T-shirt in size ${selected.value}. Your demo bag has ${cartQuantity()} ${itemWord}.`;
  });

  form.addEventListener("change", () => {
    sizeError.hidden = true;
    form.querySelectorAll('input[name="size"]').forEach((input) => {
      input.removeAttribute("aria-invalid");
    });
  });

  bagItems.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const button = event.target.closest("[data-quantity-change][data-size]");
    if (!(button instanceof HTMLButtonElement)) return;

    const size = button.dataset.size;
    const change = Number(button.dataset.quantityChange);
    const nextQuantity = (cart.get(size) ?? 0) + change;
    if (nextQuantity > 0) {
      cart.set(size, nextQuantity);
    } else {
      cart.delete(size);
    }
    renderBag();
    bagStatus.textContent = cartQuantity()
      ? `Updated size ${size}. Your demo bag has ${cartQuantity()} items.`
      : "Your demo bag is empty. Choose a size to try it again.";
  });

  clearBag.addEventListener("click", () => {
    cart.clear();
    renderBag();
    bagStatus.textContent =
      "Your demo bag is empty. Choose a size to try it again.";
    form.querySelector('input[name="size"]:checked')?.focus();
  });

  checkoutForm.addEventListener("submit", (event) => {
    event.preventDefault();
    clearCheckoutError();

    const fulfillment = checkoutForm.querySelector(
      'input[name="fulfillment"]:checked',
    );
    if (cartQuantity() === 0) {
      showCheckoutError(
        "Add at least one shirt before finishing a demo order.",
      );
      return;
    }
    if (!storageAvailable || !historyReadable) {
      showCheckoutError(
        "Saved history is unavailable, so this demo order cannot be confirmed.",
      );
      return;
    }
    if (!fulfillment) {
      fulfillmentOptions.setAttribute("aria-invalid", "true");
      showCheckoutError("Choose a demo pickup or delivery scenario.");
      fulfillmentOptions.querySelector("input").focus();
      return;
    }
    if (!demoConfirmation.checked) {
      demoConfirmation.setAttribute("aria-invalid", "true");
      showCheckoutError("Confirm that this is a fictional demo order.");
      demoConfirmation.focus();
      return;
    }

    const items = sizes
      .filter((size) => cart.has(size))
      .map((size) => ({ size, quantity: cart.get(size) }));
    const totalCents = cartQuantity() * itemPriceCents;
    const order = {
      reference: `MSV-${crypto.randomUUID().slice(0, 8).toUpperCase()}`,
      createdAt: new Date().toISOString(),
      fulfillment: fulfillment.value,
      items,
      totalCents,
    };
    const nextOrders = [order, ...orders];
    if (!saveOrders(nextOrders)) return;

    orders = nextOrders;
    renderHistory();
    orderReference.textContent = order.reference;
    orderTotal.textContent = money.format(order.totalCents / 100);
    orderConfirmation.hidden = false;
    checkoutStatus.textContent =
      "Your fake order reference and total are saved in this browser only.";
    cart.clear();
    checkoutForm.reset();
    renderBag();
    bagStatus.textContent =
      "Demo order saved. Your demo bag is empty and ready for another test.";
    orderConfirmation.focus();
  });

  checkoutForm.addEventListener("change", clearCheckoutError);

  clearHistory.addEventListener("click", () => {
    try {
      window.localStorage.removeItem(storageKey);
    } catch (error) {
      if (error instanceof DOMException) {
        storageAvailable = false;
        checkoutStatus.textContent =
          "Saved demo history could not be cleared because browser storage is unavailable.";
        renderBag();
        renderHistory();
        return;
      }
      throw error;
    }
    orders = [];
    historyReadable = true;
    orderConfirmation.hidden = true;
    checkoutStatus.textContent = "Saved demo history was cleared.";
    renderHistory();
  });
})();
