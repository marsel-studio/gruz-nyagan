/* Retry the same URL, retaining a private client-side tracking fragment.
   Never read or transmit the fragment here. */
document.getElementById('retry').addEventListener('click', event => {
  event.preventDefault();
  location.reload();
});
