import fetchData from "./fetch.js";

import {
  createDetailedServicesSection,
  createWhyUsSection,
  createFeaturesSection,
  createStructureCard,
  createLoginSignUpForm,
  contactSectionLocalStorage,
  createHamburgerButton,
  blogPagination,
  createBlogSection,
  createPricingSection,
  createFaqSection,
  createContactSection,
  createNewsletterSection,
  createFooterSection,
} from "./render.js";

document.addEventListener("DOMContentLoaded", async () => {
  const path = window.location.pathname.toLowerCase();
  const faqs = await fetchData("faqs");
  const button = document.querySelector(".m-right button");

  if (button) {
    button.addEventListener("click", () => {
      alert("Buton tiklandi");
    });
  }

  const isLoginPage = path.includes("login");
  const isPricingPage = path.includes("pricing");
  const isSignupPage = path.includes("signup");
  const isBlogPage = path.includes("blog");
  const isServicesPage = path.includes("services");

  if (isLoginPage) {
    createLoginSignUpForm("login");
    return;
  }

  if (isPricingPage) {
    createHamburgerButton();
    contactSectionLocalStorage();
    const pricing = await fetchData("pricing");
    createPricingSection(pricing);

    createFaqSection(faqs);
    createContactSection();
    createNewsletterSection();
    createFooterSection();
    return;
  }

  if (isSignupPage) {
    createLoginSignUpForm("signup");
    return;
  }

  if (isBlogPage) {
    const data = await fetchData("blog-posts");
    const blogs = await fetchData("blog-post-cards");
    createHamburgerButton();
    blogPagination(data);
    createBlogSection(blogs);
    createContactSection();
    createNewsletterSection();
    createFooterSection();
    return;
  }

  if (isServicesPage) {
    createDetailedServicesSection();
    createHamburgerButton();
    contactSectionLocalStorage();
    createFaqSection(faqs);
    createContactSection();
    createNewsletterSection();
    createFooterSection();
    return;
  }

  const data = await fetchData("feature-section");
  const dataServices = await fetchData("services-card");
  createWhyUsSection();
  createFeaturesSection(data);
  createHamburgerButton();
  createStructureCard(dataServices);

  createFaqSection(faqs);
  createContactSection();
  createNewsletterSection();
  createFooterSection();
});
