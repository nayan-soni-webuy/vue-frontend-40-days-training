// favourites.js- favourite products ki id localStorage me save / remove kregi

const favourites_key = 'favouriteIds';

// saved ids ka aaray local storage se lana h, if khali h return empty...
function getFavouriteIds() {

  try {
    const saved = JSON.parse(localStorage.getItem(favourites_key));
    return Array.isArray(saved) ? saved : [];
  } catch (error) {
    console.log('Favourites could not load:', error);
    return [];
  }

}

function isFavourite(productId) {
  return getFavouriteIds().includes(productId);
}

// id pehle se hai to hata do... nahi hai to jod do
// return- true = favourite hai... false = hat gaya...
function toggleFavourite(productId) {

  let ids = getFavouriteIds();
  const alreadyFavourite = ids.includes(productId);

  if (alreadyFavourite) {
    ids = ids.filter(function(id) { 
        return id !== productId; 
    });
  } else {
    ids.push(productId);
  }

  localStorage.setItem(favourites_key, JSON.stringify(ids));

  return !alreadyFavourite;
}