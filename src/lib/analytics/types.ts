/** Locais conhecidos de links de contato / redes. */
export type LinkLocation =
  | "footer"
  | "contact"
  | "contact_fab"
  | "artwork"
  | "header"
  | "other";

/** Mapa tipado de eventos analíticos → parâmetros permitidos. */
export type AnalyticsEventMap = {
  nobre_page_view: {
    page_path: string;
    page_title: string;
  };
  whatsapp_click: {
    link_location: LinkLocation;
  };
  instagram_click: {
    link_location: LinkLocation;
  };
  artwork_view: {
    artwork_name: string;
    artwork_category: string;
  };
  contact_form_submit: Record<string, never>;
};

export type AnalyticsEventName = keyof AnalyticsEventMap;
