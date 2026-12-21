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
  contact: {
    email: 'hello@roadsideradio.co.uk',
  },
  // Starting prices. Change these when the prices are decided.
  pricing: {
    audioFrom: '£TBC',
    bannerFrom: '£TBC',
  },
}
