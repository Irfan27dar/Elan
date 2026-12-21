// Menu order from the client (21 Dec 2026): The Space sits last, then Visit Us.
export const navLinks = (home: boolean) => {
  const h = (id: string) => (home ? `#${id}` : `/#${id}`);
  return [["Services", h("services")], ["Look Book", h("lookbook")], ["The Founder", h("founder")], ["The Space", "/space"], ["Visit Us", "#visit"]] as const;
};
