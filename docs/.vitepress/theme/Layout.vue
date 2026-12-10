<script setup>
import { computed, nextTick, ref } from "vue";
import { useData } from "vitepress";
import Stories from "./Stories.vue";
const { page } = useData();
const flavors = [
  {
    name: "Orange Rush",
    color: "#ff751e",
    note: "Blood orange / tangerine",
    description:
      "Sharp blood orange opens the sip. Sweet tangerine rounds it out with a bright, sparkling finish.",
    ingredients:
      "Carbonated water, sugar, orange flavor, citric acid, caffeine (fictional formula).",
  },
  {
    name: "Lime Split",
    color: "#c3d84d",
    note: "Key lime / green apple",
    description:
      "Tart key lime meets crisp green apple, with a clean citrus snap at the finish.",
    ingredients:
      "Carbonated water, sugar, lime and apple flavors, citric acid, caffeine (fictional formula).",
  },
  {
    name: "Berry Relay",
    color: "#e98bad",
    note: "Raspberry / black cherry",
    description:
      "Bright raspberry gives way to deep black cherry in a pleasantly tart finish.",
    ingredients:
      "Carbonated water, sugar, raspberry and cherry flavors, citric acid, caffeine (fictional formula).",
  },
];
const selected = ref(0);
const flavor = computed(() => flavors[selected.value]);
const price = 2.99;
const quantity = ref(1);
const checkoutOpen = ref(false);
const orderPlaced = ref(false);
const checkoutTitle = ref(null);
const buyButton = ref(null);
const total = computed(() => (price * quantity.value).toFixed(2));
async function openCheckout() {
  quantity.value = 1;
  orderPlaced.value = false;
  checkoutOpen.value = true;
  await nextTick();
  checkoutTitle.value?.focus();
}
async function closeCheckout() {
  checkoutOpen.value = false;
  await nextTick();
  buyButton.value?.focus();
}
async function placeOrder() {
  orderPlaced.value = true;
  await nextTick();
  checkoutTitle.value?.focus();
}
</script>
<template>
  <header>
    <a class="logo" href="./" aria-label="FUEL home">FUEL<span>®</span></a>
    <nav>
      <a href="./#lineup" @click="checkoutOpen = false">The lineup</a
      ><a href="./#stories" @click="checkoutOpen = false">Stories</a>
      <a href="./#story" @click="checkoutOpen = false">Our story</a>
    </nav>
  </header>
  <main v-if="!page.isNotFound">
    <section v-show="!checkoutOpen" class="hero">
      <div class="hero-copy">
        <p class="label"><i></i> FUEL ENERGY DRINK</p>
        <h1>ONE MORE<br /><em>LAP.</em></h1>
        <p class="intro">
          For the early starts and the last stretch. Whatever your finish line
          looks like, make it yours.
        </p>
        <a class="cta" href="#lineup"
          >Explore the lineup <b aria-hidden="true">↗</b></a
        >
        <p class="concept-note">
          Fictional student concept. Prices, formulas, and orders are simulated.
        </p>
      </div>
      <div
        class="poster"
        role="img"
        :aria-label="`${flavor.name} FUEL concept can above curved running-track lanes`"
        :style="{ '--flavor-color': flavor.color }"
      >
        <div class="track">
          <div v-for="n in 7" :key="n" :style="{ inset: n * 20 + 'px' }"></div>
        </div>
        <div class="can">
          <small>SPARKLING ENERGY</small><strong>FUEL</strong>
          <div class="slashes">///</div>
          <b>{{ flavor.name.toUpperCase() }}</b
          ><small>355 mL • 12 FL OZ</small>
        </div>
        <span class="caption"
          >{{ flavor.name.toUpperCase() }} &nbsp; / &nbsp; CONCEPT</span
        >
      </div>
    </section>
    <section v-show="!checkoutOpen" id="lineup" class="lineup">
      <p class="label"><i></i> THE LINEUP</p>
      <h2>Pick your flavor.</h2>
      <div class="selector">
        <div class="choices">
          <button
            v-for="(f, index) in flavors"
            :key="f.name"
            :aria-pressed="selected === index"
            @click="selected = index"
          >
            <span class="swatch" :style="{ background: f.color }"></span
            >{{ f.name }}<span class="arrow" aria-hidden="true">↗</span>
          </button>
        </div>
        <article aria-live="polite" :style="{ '--accent': flavor.color }">
          <p class="label">TASTING NOTES · FICTIONAL FORMULA</p>
          <h3>{{ flavor.note }}</h3>
          <p>{{ flavor.description }}</p>
          <p class="price">$2.99 <span>USD / concept can</span></p>
          <button ref="buyButton" class="cta" @click="openCheckout">
            Try mock checkout <b aria-hidden="true">↗</b>
          </button>
          <p class="demo-note">Demo only. No payment or delivery.</p>
        </article>
      </div>
      <div class="product-details">
        <h3>Concept product details</h3>
        <p>
          All values below are invented for this class demo.
          Manufacturer-verified product information is unavailable.
        </p>
        <dl>
          <div>
            <dt>Serving size</dt>
            <dd>1 can · 355 mL</dd>
          </div>
          <div>
            <dt>Caffeine</dt>
            <dd>120 mg / can · mock value</dd>
          </div>
          <div>
            <dt>Nutrition</dt>
            <dd>
              100 calories · 25 g carbohydrate · 24 g sugar · 0 g fat · 0 g
              protein · 80 mg sodium per can · mock values
            </dd>
          </div>
          <div>
            <dt>Ingredients</dt>
            <dd>{{ flavor.ingredients }}</dd>
          </div>
          <div>
            <dt>Allergens</dt>
            <dd>
              Mock field: no declared allergens. Actual allergen and
              cross-contact information is unavailable.
            </dd>
          </div>
        </dl>
      </div>
    </section>
    <section
      v-if="checkoutOpen"
      id="checkout"
      class="checkout"
      aria-labelledby="checkout-title"
    >
      <p class="label">FUEL · MOCK CHECKOUT</p>
      <h2 id="checkout-title" ref="checkoutTitle" tabindex="-1">
        {{ orderPlaced ? "Demo order placed." : "Your next lap." }}
      </h2>
      <p class="demo-note">
        Fictional checkout. No payment is collected and no order is sent.
      </p>
      <div v-if="!orderPlaced" class="checkout-grid">
        <div class="order-summary">
          <h3>{{ flavor.name }}</h3>
          <p>355 mL concept can · $2.99 USD each</p>
          <label for="quantity">Quantity</label
          ><select id="quantity" v-model.number="quantity">
            <option v-for="count in 6" :key="count" :value="count">
              {{ count }}
            </option>
          </select>
          <p>Demo shipping $0.00 · demo tax $0.00</p>
          <p class="price">Total ${{ total }} USD</p>
        </div>
        <form @submit.prevent="placeOrder">
          <h3>Complete the demo</h3>
          <p>Use the button to see an example confirmation.</p>
          <button class="cta" type="submit">
            Place demo order <b aria-hidden="true">↗</b>
          </button>
        </form>
      </div>
      <p v-else role="status">
        Your simulated order contains {{ quantity }} × {{ flavor.name }} for ${{
          total
        }}
        USD. This is a practice confirmation.
      </p>
      <button class="back-link" @click="closeCheckout">
        {{ orderPlaced ? "Explore more flavors" : "Back to flavors" }}
      </button>
    </section>
    <Stories v-show="!checkoutOpen" />
    <section v-show="!checkoutOpen" id="story" class="story">
      <div>
        <p class="label">OUR STORY</p>
        <h2>The last lap is yours.</h2>
      </div>
      <p>
        Some days the win is a personal best. Other days it’s lacing up after a
        long shift. We built FUEL around that second kind of courage. You set
        the pace. We’ll meet you at the track.
      </p>
    </section>
  </main>
  <main v-else class="lineup">
    <h1>Off track.</h1>
    <a href="./">Return to FUEL</a>
  </main>
  <footer>
    <strong>FUEL</strong
    ><span>IS117 student brand concept · Fictional products</span>
  </footer>
</template>
