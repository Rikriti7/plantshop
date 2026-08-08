function formatPrice(price) {
  return `Rs. ${Number(price).toLocaleString("en-NP")}`;
}

export default formatPrice;