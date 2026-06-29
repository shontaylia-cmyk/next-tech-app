export default {
  name: 'landing-page-component',
  template: /* html */ `
    <div class="container py-4">
      <h1 class="mb-3">Welcome to Style Studio</h1>
      <p class="lead">Find hair style ideas for short, medium, and long hair in one simple place.</p>
      <p class="text-muted">We also have edge control recommendations if you need them.</p>
      <router-link to="/items" class="btn btn-browse mb-4"><i class="bi bi-list-check me-1"></i>Browse Style Ideas</router-link>

      <h2 class="h4 mt-3">About this app</h2>
      <p>
        Style Studio is a beginner-friendly prototype for exploring hair styling ideas. The app shows a collection of hairstyle options, each with a short description, category, and salon-style inspiration.
      </p>
      <p>
        Use the collection page to browse looks, then open one detail page to see more about the style and where it is available. This version uses a small example dataset loaded from a CSV file.
      </p>
    </div>
  `,
};
