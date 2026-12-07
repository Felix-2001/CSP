// The API has no pictures, so they are matched by the sauna's id.
// Importing a picture gives Vite's final address, in dev and in the build.

import smoke from './assets/smoke.png';
import lakeside from './assets/sauna2.png';
import cabin from './assets/cabin.png';

export type Picture = { src: string; alt: string };

export const PICTURES: Record<string, Picture> = {
  smoke: { src: smoke, alt: 'Smoke sauna on the shore of Kuivasjärvi' },
  lakeside: { src: lakeside, alt: 'Lakeside sauna with a jetty into the lake' },
  cabin: { src: cabin, alt: 'Small wooden cabin sauna in the forest' },
};
