const categoryImages = [
  ["Wafer Chocolates", "https://cdn.grofers.com/da/cms-assets/cms/product/d2a6ef1e-2951-47a4-853b-798de2c8b4b9.png"],
  ["Filled Bars", "https://cdn.grofers.com/da/cms-assets/cms/product/e930270b-df49-4547-98fb-7a1e7d9eb35a.png"],
  ["Chocolate Packs", "https://cdn.grofers.com/da/cms-assets/cms/product/7daaea83-b276-4831-be30-366c38663add.png"],
  ["Chocolate Bars", "https://cdn.grofers.com/da/cms-assets/cms/product/406269f4-afb7-4dbf-8272-75c315319420.png"],
  ["Stick", "https://cdn.grofers.com/da/cms-assets/cms/product/486f8b60-315e-46c7-acd3-6a362312cbcb.png"],
  ["Nutrition Bars", "https://cdn.grofers.com/da/cms-assets/cms/product/4e349673-fa72-48af-936a-f79ea36d00eb.png"],
  ["Chocolate Gift Pack", "https://cdn.grofers.com/da/cms-assets/cms/product/e7e9cf6d-16c3-4d3a-9e0f-b449434afe82.png"],
  ["Shaped Chocolates", "https://cdn.grofers.com/da/cms-assets/cms/product/39425fe0-8100-4ec3-950f-f2b75995ed09.png"],
  ["Cups", "https://cdn.grofers.com/da/cms-assets/cms/product/edc40da2-8b95-416c-9ab6-3452dce93543.png"],
  ["Croissant & Rolls", "https://cdn.grofers.com/da/cms-assets/cms/product/e8a27e8a-e80f-40d2-8aa4-a34e5e715ab6.png"],
];

export const categories = [...categoryImages, ...categoryImages].map(([name, image]) => ({
  name,
  image,
}));
