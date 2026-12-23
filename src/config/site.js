/**
 * Roadside Adverts - site configuration.
 * Change the contact details here and every page follows.
 */
export const site = {
  name: 'Roadside Adverts',
  tagline: 'Advertise on Roadside Radio',
  stationName: 'Roadside Radio',
  stationTagline: 'Your Hit Music Station',
  stationUrl: import.meta.env.VITE_STATION_URL || 'https://radio.roadsideradio.co.uk',
  // BOP API, same-origin through the nginx /bop/ proxy in production.
  // Set VITE_BOP_API_BASE_URL only if the site calls the BOP directly.
  apiBaseUrl: import.meta.env.VITE_BOP_API_BASE_URL || '/bop',
  contact: {
    email: 'hello@roadsideradio.co.uk',
  },
  // Starting prices in pounds per month. Change prices here and the page follows.
  pricing: {
    audioFrom: '£5',
    bannerFrom: '£3',
    comboFrom: '£7',
  },
}
