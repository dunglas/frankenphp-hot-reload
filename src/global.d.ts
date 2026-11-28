export {};

import { Application } from "@hotwired/stimulus";

declare global {
  interface Window {
    Idiomorph?: typeof import("idiomorph").Idiomorph;
    Turbo?: typeof import("@hotwired/turbo");
    Stimulus?: Application;
  }
}
