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
  // Starting prices in pounds per month. Change prices here and the page follows.
  pricing: {
    audioFrom: '£5',
    bannerFrom: '£3',
    comboFrom: '£7',
  },
}
