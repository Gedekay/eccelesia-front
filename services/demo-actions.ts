export type DemoAction = "create" | "save" | "publish" | "reply" | "upload";

/** Retourne une réponse simulée pour donner du feedback sans serveur. */
export function simulateAction(action: DemoAction, subject: string) {
  const verbs: Record<DemoAction, string> = {
    create: "a été ajouté à la démonstration",
    save: "a été enregistré dans la démonstration",
    publish: "est prêt à être publié en mode démo",
    reply: "a reçu une réponse de démonstration",
    upload: "a été ajouté à la médiathèque de démonstration",
  };
  return `${subject} ${verbs[action]}. Aucune donnée n’a été envoyée.`;
}
