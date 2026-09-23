export function rankProducts(
  products = []
) {
  
  return [...products].sort(
    (a, b) =>
    getScore(b) -
    getScore(a)
  );
}

function getScore(
  product = {}
) {
  
  let score = 0;
  
  score +=
    (product.views || 0) * 0.3;
  
  score +=
    (product.likes || 0) * 2;
  
  score +=
    (product.sold || 0) * 3;
  
  score +=
    (product.reviews || 0) * 1.5;
  
  score +=
    (product.rating || 0) * 5;
  
  if (product.featured) {
    score += 100;
  }
  
  if (product.trending) {
    score += 50;
  }
  
  return score;
}