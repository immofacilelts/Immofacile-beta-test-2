import React, { useState, useEffect } from "react";
import {
  Home, Building2, Users, MessageSquare, Settings, Bell, Search, Plus,
  TrendingUp, TrendingDown, CheckCircle2, AlertCircle, Clock, FileText,
  Euro, ChevronRight, ArrowLeft, Download, Send, Paperclip, Wrench,
  ShieldCheck, X, Star, Calendar, MapPin, Ruler, Layers, Zap, Menu,
  LogOut, User, CreditCard, Sparkles, ChevronLeft, Image as ImageIcon,
  Check, PenLine, Calculator, Scale, Landmark, Percent, TrendingUp as TrendUp,
  BookOpen, Gavel, ClipboardCheck, FileSignature, ExternalLink, Info,
  AlertTriangle, Hammer, Camera, Receipt, Umbrella, TrendingUp as TU2,
  Lightbulb, ShieldAlert, Lock, FileCheck, HelpCircle, ArrowRight, Banknote,
  RefreshCw, Wallet
} from "lucide-react";

// ---------------------------------------------------------------------------
// DONNÉES SIMULÉES (cohérentes entre tous les écrans)
// ---------------------------------------------------------------------------
const LOTS = [
  {
    id: "1", adresse: "14 rue des Lilas", ville: "Bordeaux", surface: 65, pieces: 3,
    etage: "3e étage avec ascenseur", dpe: "D", loyer: 820, charges: 80, statut: "ajour",
    typeBail: "Vide — 3 ans", dateEffet: "15 mars 2024", tags: ["Acquis en 2019", "Loi Pinel"],
    locataire: { nom: "Marie Dubois", initiales: "MD", anciennete: "14 mois", ponctualite: "14/14", score: 92 },
    paiements: [
      { mois: "Novembre 2025", montant: 900, statut: "reçu", date: "03/11" },
      { mois: "Octobre 2025", montant: 900, statut: "reçu", date: "02/10" },
      { mois: "Septembre 2025", montant: 900, statut: "reçu", date: "04/09" },
      { mois: "Août 2025", montant: 900, statut: "reçu", date: "01/08" },
      { mois: "Juillet 2025", montant: 900, statut: "reçu", date: "03/07" },
      { mois: "Juin 2025", montant: 900, statut: "reçu", date: "02/06" },
    ],
    documents: [
      { nom: "Bail signé — Marie Dubois", type: "Bail", date: "15/03/2024", taille: "248 Ko" },
      { nom: "État des lieux d'entrée", type: "EDL", date: "15/03/2024", taille: "1,2 Mo" },
      { nom: "Diagnostic DPE", type: "Diagnostic", date: "10/03/2024", taille: "512 Ko" },
      { nom: "Quittance — Octobre 2025", type: "Quittance", date: "02/10/2025", taille: "96 Ko" },
    ],
    travaux: [
      { titre: "Remplacement du chauffe-eau", artisan: "Aquitaine Plomberie", statut: "terminé",
        montant: 890, deductible: true, facture: "facture-chauffe-eau.pdf", photos: 2,
        etapes: [
          { date: "12/09/2025", texte: "Signalement de la panne par la locataire" },
          { date: "14/09/2025", texte: "Devis accepté — 890 € TTC" },
          { date: "18/09/2025", texte: "Intervention réalisée, chauffe-eau 200L posé" },
          { date: "19/09/2025", texte: "Facture déposée et archivée" },
        ] },
      { titre: "Rafraîchissement peinture entrée", artisan: "Déco Bordeaux Rénov", statut: "terminé",
        montant: 420, deductible: true, facture: "facture-peinture.pdf", photos: 3,
        etapes: [
          { date: "05/06/2025", texte: "Devis accepté — 420 € TTC" },
          { date: "12/06/2025", texte: "Travaux réalisés en une journée" },
          { date: "13/06/2025", texte: "Facture déposée, photos avant/après archivées" },
        ] },
    ],
  },
  {
    id: "2", adresse: "8 avenue Thiers", ville: "Bordeaux", surface: 42, pieces: 2,
    etage: "1er étage", dpe: "C", loyer: 680, charges: 55, statut: "ajour",
    typeBail: "Vide — 3 ans", dateEffet: "1 septembre 2023", tags: ["Acquis en 2021"],
    locataire: { nom: "M. Charpentier", initiales: "MC", anciennete: "26 mois", ponctualite: "26/26", score: 88 },
    paiements: [
      { mois: "Novembre 2025", montant: 735, statut: "reçu", date: "02/11" },
      { mois: "Octobre 2025", montant: 735, statut: "reçu", date: "03/10" },
      { mois: "Septembre 2025", montant: 735, statut: "reçu", date: "01/09" },
      { mois: "Août 2025", montant: 735, statut: "reçu", date: "02/08" },
      { mois: "Juillet 2025", montant: 735, statut: "reçu", date: "04/07" },
      { mois: "Juin 2025", montant: 735, statut: "reçu", date: "01/06" },
    ],
    documents: [
      { nom: "Bail signé — M. Charpentier", type: "Bail", date: "01/09/2023", taille: "244 Ko" },
      { nom: "État des lieux d'entrée", type: "EDL", date: "01/09/2023", taille: "980 Ko" },
      { nom: "Diagnostic DPE", type: "Diagnostic", date: "20/08/2023", taille: "498 Ko" },
    ],
    travaux: [
      { titre: "Remplacement de la VMC", artisan: "Gironde Ventilation", statut: "en cours",
        montant: 640, deductible: true, facture: null, photos: 1,
        etapes: [
          { date: "28/10/2025", texte: "Signalement : VMC bruyante et inefficace" },
          { date: "02/11/2025", texte: "Devis accepté — 640 € TTC" },
          { date: "En attente", texte: "Intervention planifiée le 14/11/2025" },
        ] },
    ],
  },
  {
    id: "3", adresse: "3 cours d'Albret", ville: "Bordeaux", surface: 78, pieces: 4,
    etage: "2e étage", dpe: "D", loyer: 960, charges: 90, statut: "retard",
    typeBail: "Vide — 3 ans", dateEffet: "10 janvier 2023", tags: ["Acquis en 2018"],
    locataire: { nom: "M. Lefèvre", initiales: "ML", anciennete: "34 mois", ponctualite: "33/34", score: 74 },
    paiements: [
      { mois: "Novembre 2025", montant: 1050, statut: "retard", date: "—" },
      { mois: "Octobre 2025", montant: 1050, statut: "reçu", date: "05/10" },
      { mois: "Septembre 2025", montant: 1050, statut: "reçu", date: "03/09" },
      { mois: "Août 2025", montant: 1050, statut: "reçu", date: "06/08" },
      { mois: "Juillet 2025", montant: 1050, statut: "reçu", date: "02/07" },
      { mois: "Juin 2025", montant: 1050, statut: "reçu", date: "04/06" },
    ],
    documents: [
      { nom: "Bail signé — M. Lefèvre", type: "Bail", date: "10/01/2023", taille: "252 Ko" },
      { nom: "État des lieux d'entrée", type: "EDL", date: "10/01/2023", taille: "1,4 Mo" },
      { nom: "Diagnostic DPE", type: "Diagnostic", date: "20/12/2022", taille: "506 Ko" },
    ],
    travaux: [
      { titre: "Réparation radiateur salon", artisan: "Bordeaux Chauffage Pro", statut: "en cours",
        montant: 280, deductible: true, facture: null, photos: 1,
        etapes: [
          { date: "Hier 10:15", texte: "Signalement par la locataire via la messagerie (photo jointe)" },
          { date: "Hier 10:40", texte: "Mise en relation avec Bordeaux Chauffage Pro" },
          { date: "Aujourd'hui", texte: "RDV d'intervention confirmé pour vendredi 14h-16h" },
        ] },
      { titre: "Réfection joints salle de bain", artisan: "Aquitaine Plomberie", statut: "terminé",
        montant: 190, deductible: true, facture: "facture-joints-sdb.pdf", photos: 2,
        etapes: [
          { date: "15/04/2025", texte: "Devis accepté — 190 € TTC" },
          { date: "22/04/2025", texte: "Intervention réalisée" },
          { date: "23/04/2025", texte: "Facture déposée et archivée" },
        ] },
    ],
  },
  {
    id: "4", adresse: "22 rue Vital-Carles", ville: "Talence", surface: 55, pieces: 3,
    etage: "Rez-de-chaussée", dpe: "E", loyer: 615, charges: 60, statut: "bientot",
    typeBail: "Bientôt libre — préavis en cours", dateEffet: "—", tags: ["Acquis en 2020", "SCI Familiale"],
    locataire: { nom: "Mme Faure", initiales: "MF", anciennete: "préavis 60j", ponctualite: "22/22", score: 90 },
    paiements: [
      { mois: "Novembre 2025", montant: 675, statut: "reçu", date: "03/11" },
      { mois: "Octobre 2025", montant: 675, statut: "reçu", date: "02/10" },
      { mois: "Septembre 2025", montant: 675, statut: "reçu", date: "01/09" },
      { mois: "Août 2025", montant: 675, statut: "reçu", date: "04/08" },
      { mois: "Juillet 2025", montant: 675, statut: "reçu", date: "02/07" },
      { mois: "Juin 2025", montant: 675, statut: "reçu", date: "03/06" },
    ],
    documents: [
      { nom: "Bail signé — Mme Faure", type: "Bail", date: "05/05/2024", taille: "246 Ko" },
      { nom: "Préavis de départ", type: "Courrier", date: "01/11/2025", taille: "88 Ko" },
      { nom: "Diagnostic DPE", type: "Diagnostic", date: "20/04/2024", taille: "502 Ko" },
    ],
    travaux: [
      { titre: "Remise en état avant relocation", artisan: "Déco Bordeaux Rénov", statut: "planifié",
        montant: 1450, deductible: true, facture: null, photos: 0,
        etapes: [
          { date: "05/11/2025", texte: "Préavis reçu — départ prévu fin décembre" },
          { date: "08/11/2025", texte: "Devis accepté : peinture complète + petites réparations" },
          { date: "Planifié", texte: "Intervention prévue première semaine de janvier 2026" },
        ] },
      { titre: "Renouvellement du diagnostic DPE", artisan: "Diag33 Expertises", statut: "planifié",
        montant: 120, deductible: false, facture: null, photos: 0,
        etapes: [
          { date: "08/11/2025", texte: "DPE actuel classé E — renouvellement conseillé avant relocation" },
          { date: "Planifié", texte: "Visite du diagnostiqueur à programmer en janvier 2026" },
        ] },
    ],
  },
];

const CANDIDATS = [
  {
    id: "c1", nom: "Julien Mercier", initiales: "JM", score: 91, niveau: "élevé",
    contrat: "CDI", poste: "Ingénieur logiciel", revenus: 3350, ratio: "4,1x", garant: false,
    pieces: ["Pièce d'identité", "3 derniers bulletins de salaire", "Contrat de travail CDI", "Dernier avis d'imposition", "Justificatif de domicile"],
    facteurs: [
      { critere: "Stabilité du contrat", appreciation: "positif", detail: "CDI hors période d'essai" },
      { critere: "Taux d'effort", appreciation: "positif", detail: "Revenus = 4,1x le loyer (seuil recommandé : 3x)" },
      { critere: "Garant", appreciation: "neutre", detail: "Absent, mais compensé par des revenus confortables" },
      { critere: "Complétude du dossier", appreciation: "positif", detail: "Toutes les pièces attendues ont été fournies" },
    ],
    piecesManquantes: [],
  },
  {
    id: "c2", nom: "Sophie Bertaud", initiales: "SB", score: 78, niveau: "moyen",
    contrat: "CDD", poste: "Chargée de communication", revenus: 2450, ratio: "3,0x", garant: true,
    pieces: ["Pièce d'identité", "3 derniers bulletins de salaire", "Contrat de travail CDD", "Dernier avis d'imposition", "Justificatif de domicile", "Dossier garant complet"],
    facteurs: [
      { critere: "Stabilité du contrat", appreciation: "négatif", detail: "CDD — contrat moins pérenne qu'un CDI" },
      { critere: "Taux d'effort", appreciation: "neutre", detail: "Revenus = 3,0x le loyer — seuil atteint mais sans marge" },
      { critere: "Garant", appreciation: "positif", detail: "Garant présent, dossier garant complet et vérifié" },
      { critere: "Complétude du dossier", appreciation: "positif", detail: "Toutes les pièces attendues ont été fournies" },
    ],
    piecesManquantes: [],
  },
  {
    id: "c3", nom: "Thomas Riviere", initiales: "TR", score: 58, niveau: "faible",
    contrat: "Indépendant", poste: "Consultant freelance", revenus: 2100, ratio: "2,6x", garant: false,
    pieces: ["Pièce d'identité", "2 derniers bilans comptables", "Dernier avis d'imposition", "Justificatif de domicile"],
    facteurs: [
      { critere: "Stabilité du contrat", appreciation: "négatif", detail: "Statut indépendant — revenus variables d'une année sur l'autre" },
      { critere: "Taux d'effort", appreciation: "négatif", detail: "Revenus = 2,6x le loyer — en-dessous du seuil recommandé de 3x" },
      { critere: "Garant", appreciation: "négatif", detail: "Aucun garant ni caution fournis" },
      { critere: "Complétude du dossier", appreciation: "négatif", detail: "Seulement 2 bilans fournis sur les 3 années généralement demandées pour un profil indépendant" },
    ],
    piecesManquantes: ["3ᵉ bilan comptable (année N-3)", "Attestation URSSAF à jour", "Garant ou caution Visale"],
  },
];

const CONVERSATIONS = [
  {
    id: "conv1", nom: "Mme Petit", initiales: "MP", bien: "3 cours d'Albret",
    apercu: "Bonjour Marc, le radiateur du salon…", heure: "10:15", nonlu: true,
    messages: [
      { de: "eux", texte: "Bonjour Marc, le radiateur du salon ne chauffe plus depuis ce matin. Je vous envoie une photo.", heure: "10:15" },
      { de: "eux", type: "image", nom: "radiateur-salon.jpg", heure: "10:16" },
    ],
  },
  {
    id: "conv2", nom: "Marie Dubois", initiales: "MD", bien: "14 rue des Lilas",
    apercu: "Parfait, merci beaucoup ! 🙏", heure: "Hier", nonlu: false,
    messages: [
      { de: "moi", texte: "Bonjour Marie, la quittance d'octobre est disponible dans votre espace.", heure: "Hier 09:30" },
      { de: "eux", texte: "Parfait, merci beaucoup ! 🙏", heure: "Hier 09:44" },
    ],
  },
  {
    id: "conv3", nom: "M. Charpentier", initiales: "MC", bien: "8 avenue Thiers",
    apercu: "Très bien, bonne journée.", heure: "Lun.", nonlu: false,
    messages: [
      { de: "eux", texte: "Le renouvellement du bail est-il bien pris en compte ?", heure: "Lun. 14:02" },
      { de: "moi", texte: "Oui, tout est à jour de mon côté. Bonne journée.", heure: "Lun. 14:20" },
      { de: "eux", texte: "Très bien, bonne journée.", heure: "Lun. 14:22" },
    ],
  },
];

const ACTIVITE = [
  { type: "paiement", texte: "Loyer reçu de Marie Dubois — 820 € sur votre compte bancaire", detail: "Il y a 2 h", icone: "check" },
  { type: "retard", texte: "Retard de paiement détecté — M. Lefèvre", detail: "Hier 18:42", icone: "alert" },
  { type: "message", texte: "Nouveau message de Mme Petit", detail: "Hier 10:15", icone: "message", convId: "conv1" },
  { type: "quittance", texte: "Quittance générée — 14 rue des Lilas", detail: "Lun. 09:30", icone: "file" },
  { type: "bail", texte: "Bail renouvelé — 22 rue Vital-Carles", detail: "Lun.", icone: "sparkle" },
];

// ---------------------------------------------------------------------------
// PALETTE & STYLES
// ---------------------------------------------------------------------------
const NAVY = "#0A192F";
const MINT = "#4ade80";
const MINT_DARK = "#22a95b";
const BG = "#F7F9FA";

// ---------------------------------------------------------------------------
// COMPOSANTS UTILITAIRES
// ---------------------------------------------------------------------------
function Toast({ message, onDone }) {
  useEffect(() => {
    const t = setTimeout(onDone, 3200);
    return () => clearTimeout(t);
  }, [onDone]);
  return (
    <div style={{
      position: "fixed", bottom: 24, left: "50%", transform: "translateX(-50%)",
      background: NAVY, color: "white", padding: "14px 22px", borderRadius: 14,
      display: "flex", alignItems: "center", gap: 10, zIndex: 1000,
      boxShadow: "0 12px 40px rgba(10,25,47,0.35)", fontSize: 14, fontWeight: 500,
      animation: "slideUp 0.3s ease",
    }}>
      <CheckCircle2 size={18} color={MINT} /> {message}
    </div>
  );
}

function ScoreBadge({ score, niveau, small }) {
  const map = {
    élevé: { bg: "#E7F8EE", fg: MINT_DARK, label: "Fiabilité élevée" },
    moyen: { bg: "#FFF4E0", fg: "#C77A0A", label: "Fiabilité moyenne" },
    faible: { bg: "#FDEAEA", fg: "#D64545", label: "Fiabilité faible" },
  };
  const s = map[niveau] || map["moyen"];
  return (
    <span style={{
      background: s.bg, color: s.fg, borderRadius: 999, fontWeight: 600,
      padding: small ? "3px 10px" : "5px 12px", fontSize: small ? 12 : 13,
      display: "inline-flex", alignItems: "center", gap: 6, whiteSpace: "nowrap",
    }}>
      <Star size={small ? 12 : 13} fill={s.fg} /> {score}/100
    </span>
  );
}

function StatutPill({ statut }) {
  const map = {
    ajour: { bg: "#E7F8EE", fg: MINT_DARK, label: "À jour", dot: MINT_DARK },
    retard: { bg: "#FDEAEA", fg: "#D64545", label: "Retard 5 j", dot: "#D64545" },
    bientot: { bg: "#EAF1FB", fg: "#2563C9", label: "Bientôt libre", dot: "#2563C9" },
  };
  const s = map[statut];
  return (
    <span style={{
      background: s.bg, color: s.fg, borderRadius: 999, fontWeight: 600,
      padding: "4px 12px", fontSize: 12.5, display: "inline-flex", alignItems: "center", gap: 6,
    }}>
      <span style={{ width: 7, height: 7, borderRadius: 999, background: s.dot }} /> {s.label}
    </span>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN 0 — LANDING / CONNEXION
// ---------------------------------------------------------------------------
// Pictogramme de marque : icône maison (logo d'origine conservé dans la version finale)
function LogoMark({ size = 24 }) {
  return <Home size={size} color={NAVY} strokeWidth={2.5} />;
}

function Landing({ onEnter, onTenant }) {
  return (
    <div style={{
      minHeight: "100vh", background: `linear-gradient(160deg, ${NAVY} 0%, #0d2140 55%, #123a5c 100%)`,
      display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center",
      padding: 24, position: "relative", overflow: "hidden",
    }}>
      {/* halo décoratif */}
      <div style={{ position: "absolute", width: 480, height: 480, borderRadius: "50%",
        background: `radial-gradient(circle, rgba(74,222,128,0.18), transparent 70%)`,
        top: -120, right: -80 }} />
      <div style={{ position: "absolute", width: 360, height: 360, borderRadius: "50%",
        background: `radial-gradient(circle, rgba(74,222,128,0.10), transparent 70%)`,
        bottom: -100, left: -60 }} />

      <div style={{ position: "relative", textAlign: "center", maxWidth: 560, display: "flex",
        flexDirection: "column", alignItems: "center" }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 18, marginBottom: 44 }}>
          <div style={{ width: 84, height: 84, borderRadius: 22, background: MINT,
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <LogoMark size={48} />
          </div>
          <span style={{ color: "white", fontSize: 52, fontWeight: 700, letterSpacing: -1.5 }}>
            Immo<span style={{ color: MINT }}>facile</span>
          </span>
        </div>

        <div style={{ display: "inline-flex", alignItems: "center", gap: 8, background: "rgba(74,222,128,0.15)",
          border: "1px solid rgba(74,222,128,0.35)", borderRadius: 999, padding: "7px 16px", marginBottom: 24 }}>
          <Sparkles size={14} color={MINT} />
          <span style={{ color: MINT, fontSize: 13, fontWeight: 600 }}>Sans engagement · 1 mois offert</span>
        </div>

        <h1 style={{ color: "white", fontSize: 44, fontWeight: 700, lineHeight: 1.1, margin: "0 0 18px",
          letterSpacing: -1 }}>
          La gestion locative,<br />enfin <span style={{ color: MINT, fontStyle: "italic" }}>simple</span>.
        </h1>
        <p style={{ color: "rgba(255,255,255,0.7)", fontSize: 17, lineHeight: 1.5, margin: "0 0 40px" }}>
          Baux, quittances, locataires, fiscalité : pilotez tout votre patrimoine
          depuis une seule plateforme. Moins de 10 € par lot et par mois.
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: 14, alignItems: "center", maxWidth: 400, margin: "0 auto" }}>
          <button onClick={onEnter} style={{
            width: "100%", background: "white", color: MINT_DARK,
            border: "1px solid rgba(255,255,255,0.25)", borderRadius: 14, padding: "16px 28px",
            fontSize: 15.5, fontWeight: 600, cursor: "pointer", display: "inline-flex", alignItems: "center",
            justifyContent: "center", gap: 10, transition: "background 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.background = "#F0FDF6"}
            onMouseLeave={e => e.currentTarget.style.background = "white"}>
            Accéder à la démo — Espace propriétaire <ChevronRight size={19} />
          </button>

          <button onClick={onTenant} style={{
            width: "100%", background: MINT, color: NAVY, border: "none", borderRadius: 14, padding: "16px 28px",
            fontSize: 15.5, fontWeight: 700, cursor: "pointer", display: "inline-flex", alignItems: "center",
            justifyContent: "center", gap: 10, boxShadow: "0 10px 30px rgba(74,222,128,0.35)", transition: "transform 0.15s",
          }}
            onMouseEnter={e => e.currentTarget.style.transform = "translateY(-2px)"}
            onMouseLeave={e => e.currentTarget.style.transform = "translateY(0)"}>
            Accéder à la démo — Espace locataire <ChevronRight size={19} />
          </button>
        </div>

        <div style={{ marginTop: 44, display: "flex", gap: 32, justifyContent: "center", flexWrap: "wrap" }}>
          {[["4,8/5", "Note Trustpilot"], ["2 400+", "Bailleurs accompagnés"], ["Yousign", "Signature certifiée eIDAS"]].map(([v, l]) => (
            <div key={l} style={{ textAlign: "center" }}>
              <div style={{ color: "white", fontSize: 20, fontWeight: 700 }}>{v}</div>
              <div style={{ color: "rgba(255,255,255,0.55)", fontSize: 12.5 }}>{l}</div>
            </div>
          ))}
        </div>
      </div>

      <div style={{ position: "absolute", bottom: 20, color: "rgba(255,255,255,0.35)", fontSize: 12 }}>
        Version bêta — démonstrateur · Données simulées
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// LAYOUT PROPRIÉTAIRE (sidebar + topbar)
// ---------------------------------------------------------------------------
function Shell({ current, onNav, onLogout, children, notifCount, onNotif, onLegal }) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const items = [
    { id: "dashboard", label: "Tableau de bord", icon: Home },
    { id: "lots", label: "Mes lots", icon: Building2 },
    { id: "suivi-travaux", label: "Suivi des travaux", icon: Hammer },
    { id: "candidatures", label: "Candidatures", icon: Users },
    { id: "messagerie", label: "Messagerie", icon: MessageSquare, badge: notifCount },
    { id: "fiscalite", label: "Gestion — Fiscalité", icon: Calculator },
    { id: "outils", label: "Outils & simulateurs", icon: Wallet },
    { id: "conseil", label: "Conseils - Assurances", icon: Lightbulb },
    { id: "parametres", label: "Abonnement", icon: CreditCard },
  ];
  return (
    <div style={{ minHeight: "100vh", background: BG, display: "flex" }}>
      {/* Sidebar desktop */}
      <aside style={{
        width: 258, background: NAVY, padding: "24px 16px", position: "sticky", top: 0, height: "100vh",
        display: "flex", flexDirection: "column", flexShrink: 0,
      }} className=" imf-sidebar">
        <div style={{ display: "flex", alignItems: "center", gap: 9, padding: "0 8px 28px" }}>
          <div style={{ width: 32, height: 32, borderRadius: 9, background: MINT,
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <LogoMark size={18} />
          </div>
          <span style={{ color: "white", fontSize: 19, fontWeight: 700 }}>
            Immo<span style={{ color: MINT }}>facile</span>
          </span>
        </div>
        <div style={{ padding: "0 8px 8px", color: "rgba(255,255,255,0.4)", fontSize: 11,
          fontWeight: 600, letterSpacing: 0.5, textTransform: "uppercase" }}>Pilotage</div>
        <nav style={{ display: "flex", flexDirection: "column", gap: 3 }}>
          {items.map(it => {
            const active = current === it.id;
            const Icon = it.icon;
            return (
              <button key={it.id} onClick={() => onNav(it.id)} style={{
                display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", borderRadius: 10,
                border: "none", cursor: "pointer", textAlign: "left", width: "100%", fontSize: 14.5,
                fontWeight: active ? 600 : 500, position: "relative", whiteSpace: "nowrap",
                background: active ? "rgba(74,222,128,0.14)" : "transparent",
                color: active ? MINT : "rgba(255,255,255,0.72)", transition: "background 0.15s",
              }}>
                <Icon size={19} style={{ flexShrink: 0 }} /> {it.label}
                {it.badge > 0 && (
                  <span style={{ marginLeft: "auto", background: MINT, color: NAVY, borderRadius: 999,
                    minWidth: 20, height: 20, fontSize: 12, fontWeight: 700, display: "flex",
                    alignItems: "center", justifyContent: "center", padding: "0 6px" }}>{it.badge}</span>
                )}
              </button>
            );
          })}
        </nav>
        <div style={{ marginTop: "auto", borderTop: "1px solid rgba(255,255,255,0.1)", paddingTop: 12 }}>
          <button onClick={onLogout} style={{
            display: "flex", alignItems: "center", gap: 12, padding: "11px 12px", borderRadius: 10,
            border: "none", cursor: "pointer", width: "100%", fontSize: 14, fontWeight: 500,
            background: "transparent", color: "rgba(255,255,255,0.6)",
          }}><LogOut size={18} /> Quitter la démo</button>
        </div>
      </aside>

      {/* Colonne principale */}
      <div style={{ flex: 1, display: "flex", flexDirection: "column", minWidth: 0 }}>
        <header style={{
          height: 64, background: "white", borderBottom: "1px solid #EAEEF1", display: "flex",
          alignItems: "center", padding: "0 28px", gap: 16, position: "sticky", top: 0, zIndex: 50,
        }}>
          <button className="imf-burger" onClick={() => setMobileOpen(true)} style={{
            display: "none", background: "none", border: "none", cursor: "pointer",
          }}><Menu size={22} color={NAVY} /></button>
          <div style={{ flex: 1, maxWidth: 420, display: "flex", alignItems: "center", gap: 10,
            background: BG, borderRadius: 11, padding: "9px 14px" }} className="imf-search">
            <Search size={17} color="#9AA5B1" />
            <input placeholder="Rechercher un lot, un locataire…" style={{
              border: "none", background: "transparent", outline: "none", fontSize: 14, flex: 1, color: NAVY }} />
          </div>
          <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 18 }}>
            <button onClick={onNotif} style={{ position: "relative", background: "none", border: "none", cursor: "pointer" }}>
              <Bell size={21} color={NAVY} />
              {notifCount > 0 && <span style={{ position: "absolute", top: -3, right: -3, width: 9, height: 9,
                borderRadius: 999, background: "#D64545", border: "2px solid white" }} />}
            </button>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <div style={{ width: 36, height: 36, borderRadius: 999, background: NAVY, color: "white",
                display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 14 }}>M</div>
              <div className="imf-username" style={{ lineHeight: 1.2 }}>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: NAVY }}>Marc Rivière</div>
                <div style={{ fontSize: 11.5, color: "#9AA5B1" }}>Propriétaire · 4 lots</div>
              </div>
            </div>
          </div>
        </header>

        {/* Sidebar mobile overlay */}
        {mobileOpen && (
          <div onClick={() => setMobileOpen(false)} style={{
            position: "fixed", inset: 0, background: "rgba(10,25,47,0.5)", zIndex: 200 }}>
            <div onClick={e => e.stopPropagation()} style={{
              width: 258, height: "100%", background: NAVY, padding: "24px 16px" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
                <span style={{ color: "white", fontSize: 18, fontWeight: 700 }}>Immo<span style={{ color: MINT }}>facile</span></span>
                <button onClick={() => setMobileOpen(false)} style={{ background: "none", border: "none", cursor: "pointer" }}><X size={22} color="white" /></button>
              </div>
              {items.map(it => {
                const Icon = it.icon; const active = current === it.id;
                return <button key={it.id} onClick={() => { onNav(it.id); setMobileOpen(false); }} style={{
                  display: "flex", alignItems: "center", gap: 12, padding: "12px", borderRadius: 10, border: "none",
                  cursor: "pointer", width: "100%", fontSize: 15, marginBottom: 3, whiteSpace: "nowrap",
                  background: active ? "rgba(74,222,128,0.14)" : "transparent", color: active ? MINT : "rgba(255,255,255,0.75)",
                }}><Icon size={19} style={{ flexShrink: 0 }} /> {it.label}</button>;
              })}
            </div>
          </div>
        )}

        <main style={{ flex: 1, padding: "28px", maxWidth: 1180, width: "100%", margin: "0 auto", boxSizing: "border-box" }} className="imf-main">
          {children}

          {/* Footer légal */}
          <footer style={{ marginTop: 40, paddingTop: 20, borderTop: "1px solid #EDF1F4",
            display: "flex", flexWrap: "wrap", gap: 6, alignItems: "center", justifyContent: "center" }}>
            <span style={{ fontSize: 12, color: "#9AA5B1" }}>© 2025 Immofacile — Version bêta ·</span>
            {[["cgu", "CGU"], ["confidentialite", "Confidentialité"], ["mentions", "Mentions légales"], ["cookies", "Cookies"]].map(([k, l], i, arr) => (
              <React.Fragment key={k}>
                <button onClick={() => onLegal && onLegal(k)} style={{ background: "none", border: "none",
                  fontSize: 12, color: "#67717E", cursor: "pointer", textDecoration: "underline", textUnderlineOffset: 2, padding: 0 }}>{l}</button>
                {i < arr.length - 1 && <span style={{ fontSize: 12, color: "#C7CFD8" }}>·</span>}
              </React.Fragment>
            ))}
          </footer>
        </main>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN 1 — DASHBOARD
// ---------------------------------------------------------------------------
function Dashboard({ onOpenLot, onOpenConv }) {
  const kpis = [
    { label: "Loyers du mois", val: "5 240 €", sub: "Sur 5 300 € attendus", trend: "+3,2 %", up: true, icon: Euro },
    { label: "Taux d'occupation", val: "100 %", sub: "Aucune vacance", trend: "7/7 lots", up: true, icon: Building2 },
    { label: "Loyers en retard", val: "960 €", sub: "M. Lefèvre · 5 jours", trend: "1 lot", up: false, icon: AlertCircle },
    { label: "Rentabilité nette", val: "5,2 %", sub: "Vs 4,4 % en 2024", trend: "+0,8 %", up: true, icon: TrendingUp },
  ];
  const iconMap = { check: CheckCircle2, alert: AlertCircle, message: MessageSquare, file: FileText, sparkle: Sparkles };
  const colorMap = { check: MINT_DARK, alert: "#D64545", message: "#2563C9", file: "#7A5AF8", sparkle: "#C77A0A" };
  return (
    <div>
      <div style={{ marginBottom: 24 }}>
        <h1 style={{ fontSize: 26, fontWeight: 700, color: NAVY, margin: "0 0 4px" }}>Bonjour Marc 👋</h1>
        <p style={{ color: "#67717E", fontSize: 15, margin: 0 }}>Voici un résumé de votre activité — novembre 2025.</p>
      </div>

      {/* KPIs */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 16, marginBottom: 28 }}>
        {kpis.map(k => {
          const Icon = k.icon;
          return (
            <div key={k.label} style={{ background: "white", borderRadius: 16, padding: 20, border: "1px solid #EDF1F4" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 14 }}>
                <div style={{ width: 38, height: 38, borderRadius: 10, background: BG,
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <Icon size={19} color={NAVY} />
                </div>
                <span style={{ fontSize: 12, fontWeight: 600, color: k.up ? MINT_DARK : "#D64545",
                  background: k.up ? "#E7F8EE" : "#FDEAEA", borderRadius: 999, padding: "3px 9px",
                  display: "inline-flex", alignItems: "center", gap: 3 }}>
                  {k.up ? <TrendingUp size={12} /> : <TrendingDown size={12} />}{k.trend}
                </span>
              </div>
              <div style={{ fontSize: 25, fontWeight: 700, color: NAVY, letterSpacing: -0.5 }}>{k.val}</div>
              <div style={{ fontSize: 13, color: "#67717E", marginTop: 3 }}>{k.label}</div>
              <div style={{ fontSize: 12, color: "#9AA5B1", marginTop: 6 }}>{k.sub}</div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1.4fr 1fr", gap: 20 }} className="imf-dash-grid">
        {/* Lots actifs */}
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", overflow: "hidden" }}>
          <div style={{ padding: "18px 20px", display: "flex", justifyContent: "space-between", alignItems: "center",
            borderBottom: "1px solid #EDF1F4" }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: NAVY, margin: 0 }}>Mes lots actifs</h2>
            <span style={{ fontSize: 13, color: "#9AA5B1" }}>4 biens</span>
          </div>
          {LOTS.map((l, i) => (
            <button key={l.id} onClick={() => onOpenLot(l.id)} style={{
              display: "flex", alignItems: "center", gap: 14, padding: "16px 20px", width: "100%",
              border: "none", borderTop: i === 0 ? "none" : "1px solid #F1F4F6", background: "white",
              cursor: "pointer", textAlign: "left", transition: "background 0.12s",
            }}
              onMouseEnter={e => e.currentTarget.style.background = BG}
              onMouseLeave={e => e.currentTarget.style.background = "white"}>
              <div style={{ width: 44, height: 44, borderRadius: 11, flexShrink: 0,
                background: l.statut === "retard" ? "#FDEAEA" : l.statut === "bientot" ? "#EAF1FB" : "#E7F8EE",
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Building2 size={21} color={l.statut === "retard" ? "#D64545" : l.statut === "bientot" ? "#2563C9" : MINT_DARK} />
              </div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14.5, fontWeight: 600, color: NAVY }}>{l.adresse} — {l.ville}</div>
                <div style={{ fontSize: 12.5, color: "#9AA5B1", marginTop: 2 }}>{l.surface} m² · {l.locataire.nom}</div>
              </div>
              <div style={{ textAlign: "right", flexShrink: 0 }}>
                <div style={{ marginBottom: 5 }}><StatutPill statut={l.statut} /></div>
                <div style={{ fontSize: 14, fontWeight: 700, color: NAVY }}>{l.loyer + l.charges} €<span style={{ fontSize: 11.5, fontWeight: 500, color: "#9AA5B1" }}>/mois</span></div>
              </div>
              <ChevronRight size={18} color="#C7CFD8" />
            </button>
          ))}
        </div>

        {/* Activité récente */}
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", overflow: "hidden" }}>
          <div style={{ padding: "18px 20px", borderBottom: "1px solid #EDF1F4" }}>
            <h2 style={{ fontSize: 16, fontWeight: 700, color: NAVY, margin: 0 }}>Activité récente</h2>
          </div>
          <div style={{ padding: "8px 0" }}>
            {ACTIVITE.map((a, i) => {
              const Icon = iconMap[a.icone];
              const clickable = a.type === "message";
              return (
                <button key={i} onClick={() => clickable && onOpenConv(a.convId)} style={{
                  display: "flex", gap: 12, padding: "12px 20px", width: "100%", border: "none",
                  background: "white", textAlign: "left", cursor: clickable ? "pointer" : "default",
                  alignItems: "flex-start",
                }}
                  onMouseEnter={e => clickable && (e.currentTarget.style.background = BG)}
                  onMouseLeave={e => e.currentTarget.style.background = "white"}>
                  <div style={{ width: 32, height: 32, borderRadius: 9, flexShrink: 0,
                    background: BG, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <Icon size={16} color={colorMap[a.icone]} />
                  </div>
                  <div style={{ flex: 1 }}>
                    <div style={{ fontSize: 13.5, color: NAVY, fontWeight: 500, lineHeight: 1.35 }}>{a.texte}</div>
                    <div style={{ fontSize: 11.5, color: "#9AA5B1", marginTop: 2 }}>{a.detail}</div>
                  </div>
                  {clickable && <ChevronRight size={16} color="#C7CFD8" style={{ marginTop: 4 }} />}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN — LISTE DES LOTS (accès via sidebar "Mes lots")
// ---------------------------------------------------------------------------
function LotsList({ onOpenLot }) {
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 24 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: NAVY, margin: "0 0 4px" }}>Mes lots</h1>
          <p style={{ color: "#67717E", fontSize: 14.5, margin: 0 }}>4 biens en gestion · 3 240 € de loyers mensuels</p>
        </div>
        <button style={{ background: NAVY, color: "white", border: "none", borderRadius: 11, padding: "11px 18px",
          fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", gap: 8 }}>
          <Plus size={18} /> Nouveau lot
        </button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: 16 }}>
        {LOTS.map(l => (
          <button key={l.id} onClick={() => onOpenLot(l.id)} style={{
            background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 0, cursor: "pointer",
            textAlign: "left", overflow: "hidden", transition: "transform 0.15s, box-shadow 0.15s",
          }}
            onMouseEnter={e => { e.currentTarget.style.transform = "translateY(-3px)"; e.currentTarget.style.boxShadow = "0 12px 28px rgba(10,25,47,0.08)"; }}
            onMouseLeave={e => { e.currentTarget.style.transform = "translateY(0)"; e.currentTarget.style.boxShadow = "none"; }}>
            <div style={{ height: 90, background: `linear-gradient(135deg, ${NAVY}, #17324f)`, position: "relative",
              display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Building2 size={34} color="rgba(255,255,255,0.25)" />
              <div style={{ position: "absolute", top: 12, right: 12 }}><StatutPill statut={l.statut} /></div>
            </div>
            <div style={{ padding: 16 }}>
              <div style={{ fontSize: 15.5, fontWeight: 700, color: NAVY }}>{l.adresse}</div>
              <div style={{ fontSize: 13, color: "#9AA5B1", marginBottom: 12 }}>{l.ville}</div>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                <span style={{ fontSize: 12.5, color: "#67717E" }}>{l.surface} m² · {l.pieces} pièces</span>
                <span style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>{l.loyer + l.charges} €</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN 2 — FICHE D'UN BIEN
// ---------------------------------------------------------------------------
function LotDetail({ lot, onBack, onMessage, onToast }) {
  const [tab, setTab] = useState("apercu");
  const [generating, setGenerating] = useState(null); // null | "quittance" | "bail" | "edl"
  const tabs = [
    { id: "apercu", label: "Vue d'ensemble" },
    { id: "docs", label: "Documents" },
    { id: "finance", label: "Finance" },
    { id: "messages", label: "Messages" },
  ];
  function genDoc(type) {
    if (generating) return;
    setGenerating(type);
    const messages = {
      quittance: `Quittance générée et envoyée à ${lot.locataire.nom}`,
      bail: `Bail pré-rempli généré — prêt pour signature électronique via Yousign`,
      edl: `État des lieux pré-rempli généré — signature électronique via Yousign`,
    };
    setTimeout(() => {
      setGenerating(null);
      onToast(messages[type]);
    }, 1300);
  }
  return (
    <div>
      <button onClick={onBack} style={{ display: "flex", alignItems: "center", gap: 6, background: "none",
        border: "none", color: "#67717E", fontSize: 14, cursor: "pointer", marginBottom: 18, padding: 0 }}>
        <ArrowLeft size={17} /> Retour
      </button>

      {/* En-tête */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", overflow: "hidden", marginBottom: 20 }}>
        <div style={{ height: 120, background: `linear-gradient(135deg, ${NAVY}, #17324f)`, position: "relative",
          display: "flex", alignItems: "center", padding: "0 24px" }}>
          <Building2 size={40} color="rgba(255,255,255,0.3)" />
          <div style={{ position: "absolute", top: 16, right: 16 }}><StatutPill statut={lot.statut} /></div>
        </div>
        <div style={{ padding: "20px 24px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 14 }}>
            <div>
              <h1 style={{ fontSize: 22, fontWeight: 700, color: NAVY, margin: "0 0 6px" }}>{lot.adresse}, {lot.ville}</h1>
              <div style={{ display: "flex", gap: 18, flexWrap: "wrap", color: "#67717E", fontSize: 13.5 }}>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Ruler size={15} /> {lot.surface} m²</span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Layers size={15} /> {lot.pieces} pièces</span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}><MapPin size={15} /> {lot.etage}</span>
                <span style={{ display: "flex", alignItems: "center", gap: 5 }}><Zap size={15} /> DPE {lot.dpe}</span>
              </div>
              <div style={{ display: "flex", gap: 8, marginTop: 12 }}>
                {lot.tags.map(t => <span key={t} style={{ background: BG, color: "#67717E", fontSize: 12,
                  fontWeight: 500, borderRadius: 999, padding: "4px 11px" }}>{t}</span>)}
              </div>
            </div>
            <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 220 }} className="imf-doc-actions">
              <button onClick={() => genDoc("quittance")} disabled={!!generating} style={{
                background: generating === "quittance" ? "#C7CFD8" : MINT, color: NAVY, border: "none", borderRadius: 11,
                padding: "11px 16px", fontSize: 13.5, fontWeight: 700, cursor: generating ? "default" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8, whiteSpace: "nowrap" }}>
                {generating === "quittance" ? <><Clock size={16} /> Génération…</> : <><FileText size={16} /> Générer une quittance</>}
              </button>
              <button onClick={() => genDoc("bail")} disabled={!!generating} style={{
                background: "white", color: NAVY, border: `1.5px solid ${NAVY}`, borderRadius: 11,
                padding: "11px 16px", fontSize: 13.5, fontWeight: 600, cursor: generating ? "default" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8, whiteSpace: "nowrap",
                opacity: generating && generating !== "bail" ? 0.5 : 1 }}>
                {generating === "bail" ? <><Clock size={16} /> Génération…</> : <><FileSignature size={16} /> Générer un bail pré-rempli</>}
              </button>
              <button onClick={() => genDoc("edl")} disabled={!!generating} style={{
                background: "white", color: NAVY, border: `1.5px solid ${NAVY}`, borderRadius: 11,
                padding: "11px 16px", fontSize: 13.5, fontWeight: 600, cursor: generating ? "default" : "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8, whiteSpace: "nowrap",
                opacity: generating && generating !== "edl" ? 0.5 : 1 }}>
                {generating === "edl" ? <><Clock size={16} /> Génération…</> : <><ClipboardCheck size={16} /> Générer un état des lieux</>}
              </button>
              <div style={{ display: "flex", alignItems: "center", gap: 6, justifyContent: "center", marginTop: 2 }}>
                <ShieldCheck size={13} color="#9AA5B1" />
                <span style={{ fontSize: 11, color: "#9AA5B1" }}>
                  Signature électronique certifiée via <strong style={{ color: "#67717E" }}>Yousign</strong></span>
              </div>
            </div>
          </div>
        </div>

        {/* Onglets */}
        <div style={{ display: "flex", gap: 4, padding: "0 24px", borderTop: "1px solid #EDF1F4" }}>
          {tabs.map(t => (
            <button key={t.id} onClick={() => setTab(t.id)} style={{
              background: "none", border: "none", padding: "14px 14px", fontSize: 14,
              fontWeight: tab === t.id ? 600 : 500, color: tab === t.id ? NAVY : "#9AA5B1", cursor: "pointer",
              borderBottom: tab === t.id ? `2px solid ${MINT}` : "2px solid transparent", marginBottom: -1 }}>
              {t.label}
            </button>
          ))}
        </div>
      </div>

      {/* Contenu onglet */}
      {tab === "apercu" && (
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20 }} className="imf-dash-grid">
          <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 22 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: NAVY, margin: "0 0 16px" }}>Locataire actuel</h3>
            <div style={{ display: "flex", alignItems: "center", gap: 14, marginBottom: 18 }}>
              <div style={{ width: 48, height: 48, borderRadius: 999, background: NAVY, color: "white",
                display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 17 }}>
                {lot.locataire.initiales}</div>
              <div>
                <div style={{ fontSize: 16, fontWeight: 600, color: NAVY }}>{lot.locataire.nom}</div>
                <div style={{ fontSize: 13, color: "#9AA5B1" }}>Score de fiabilité — {lot.locataire.score}/100</div>
              </div>
            </div>
            <div style={{ display: "flex", gap: 20 }}>
              <div><div style={{ fontSize: 12, color: "#9AA5B1" }}>Ancienneté</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: NAVY }}>{lot.locataire.anciennete}</div></div>
              <div><div style={{ fontSize: 12, color: "#9AA5B1" }}>Paiements</div>
                <div style={{ fontSize: 15, fontWeight: 600, color: MINT_DARK, display: "flex", alignItems: "center", gap: 4 }}>
                  {lot.locataire.ponctualite} <Check size={15} /></div></div>
            </div>
            <button onClick={onMessage} style={{ marginTop: 20, width: "100%", background: BG, border: "none",
              borderRadius: 11, padding: "11px", fontSize: 14, fontWeight: 600, color: NAVY, cursor: "pointer",
              display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
              <MessageSquare size={17} /> Envoyer un message</button>
          </div>

          <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 22 }}>
            <h3 style={{ fontSize: 15, fontWeight: 700, color: NAVY, margin: "0 0 16px" }}>Détails du bail</h3>
            {[["Type de bail", lot.typeBail], ["Date de prise d'effet", lot.dateEffet],
              ["Loyer hors charges", `${lot.loyer} €`], ["Charges récupérables", `${lot.charges} €`],
              ["Total mensuel", `${lot.loyer + lot.charges} €`]].map(([k, v], i, arr) => (
              <div key={k} style={{ display: "flex", justifyContent: "space-between", padding: "11px 0",
                borderBottom: i < arr.length - 1 ? "1px solid #F1F4F6" : "none" }}>
                <span style={{ fontSize: 13.5, color: "#67717E" }}>{k}</span>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: NAVY }}>{v}</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "docs" && (
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", overflow: "hidden" }}>
          {lot.documents.map((d, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 14, padding: "15px 20px",
              borderTop: i === 0 ? "none" : "1px solid #F1F4F6" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "#EAF1FB",
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FileText size={19} color="#2563C9" /></div>
              <div style={{ flex: 1 }}>
                <div style={{ fontSize: 14, fontWeight: 600, color: NAVY }}>{d.nom}</div>
                <div style={{ fontSize: 12, color: "#9AA5B1" }}>{d.type} · {d.date} · {d.taille}</div>
              </div>
              <button style={{ background: BG, border: "none", borderRadius: 9, padding: "8px 12px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: NAVY }}>
                <Download size={15} /> Télécharger</button>
            </div>
          ))}
        </div>
      )}

      {tab === "finance" && (
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 22 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: NAVY, margin: "0 0 4px" }}>Historique des paiements</h3>
          <p style={{ fontSize: 13, color: "#9AA5B1", margin: "0 0 14px" }}>6 derniers mois</p>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#F2FBF6", border: "1px solid #D3F0DE",
            borderRadius: 11, padding: "10px 14px", marginBottom: 18 }}>
            <Landmark size={17} color={MINT_DARK} style={{ flexShrink: 0 }} />
            <span style={{ fontSize: 12.5, color: "#1a7a44" }}>
              Loyers versés directement sur votre <strong>compte bancaire connecté</strong> — IBAN FR76 •••• •••• 1234</span>
          </div>
          <div style={{ display: "flex", alignItems: "flex-end", gap: 12, height: 140, marginBottom: 20, padding: "0 4px" }}>
            {[...lot.paiements].reverse().map((p, i) => {
              const max = Math.max(...lot.paiements.map(x => x.montant));
              const h = p.statut === "retard" ? 20 : (p.montant / max) * 120;
              return (
                <div key={i} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", gap: 6 }}>
                  <div style={{ width: "100%", maxWidth: 42, height: h, borderRadius: "7px 7px 0 0",
                    background: p.statut === "retard" ? "#FDEAEA" : MINT,
                    border: p.statut === "retard" ? "1.5px dashed #D64545" : "none" }} />
                  <span style={{ fontSize: 10.5, color: "#9AA5B1" }}>{p.mois.split(" ")[0].slice(0, 4)}</span>
                </div>
              );
            })}
          </div>
          {lot.paiements.map((p, i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "11px 0", borderTop: "1px solid #F1F4F6" }}>
              <span style={{ fontSize: 13.5, color: NAVY }}>{p.mois}</span>
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <span style={{ fontSize: 13.5, fontWeight: 600, color: NAVY }}>{p.montant} €</span>
                {p.statut === "reçu"
                  ? <span style={{ fontSize: 12, color: MINT_DARK, background: "#E7F8EE", borderRadius: 999, padding: "3px 10px", fontWeight: 600 }}>Reçu le {p.date} sur votre compte</span>
                  : <span style={{ fontSize: 12, color: "#D64545", background: "#FDEAEA", borderRadius: 999, padding: "3px 10px", fontWeight: 600 }}>En attente</span>}
              </div>
            </div>
          ))}
        </div>
      )}

      {tab === "messages" && (
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 40, textAlign: "center" }}>
          <MessageSquare size={40} color="#C7CFD8" style={{ marginBottom: 12 }} />
          <p style={{ color: "#67717E", fontSize: 14.5, margin: "0 0 18px" }}>
            Retrouvez tous vos échanges avec {lot.locataire.nom} dans la messagerie.</p>
          <button onClick={onMessage} style={{ background: NAVY, color: "white", border: "none", borderRadius: 11,
            padding: "11px 20px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Ouvrir la conversation</button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN — SUIVI DES TRAVAUX (tous lots confondus)
// ---------------------------------------------------------------------------
const ARTISANS_FAVORIS_INIT = [
  { metier: "Chauffage", nom: "Bordeaux Chauffage Pro", note: "4,9 (127 avis)" },
  { metier: "Plomberie", nom: "Aquitaine Plomberie", note: "4,7 (94 avis)" },
  { metier: "Électricité", nom: "Elecpro33", note: "4,8 (56 avis)" },
  { metier: "Serrurerie", nom: "SerrureReact", note: "4,6 (38 avis)" },
  { metier: "Peinture & décoration", nom: "Déco Bordeaux Rénov", note: "4,9 (72 avis)" },
];

function SuiviTravaux({ onToast }) {
  const [lotFiltre, setLotFiltre] = useState("tous");
  const [contact, setContact] = useState(false);
  const [favoris, setFavoris] = useState(ARTISANS_FAVORIS_INIT);
  const [ajoutFavori, setAjoutFavori] = useState(false);
  const [nouveauMetier, setNouveauMetier] = useState("");
  const [nouveauNom, setNouveauNom] = useState("");

  const statutStyle = {
    "terminé": { bg: "#E7F8EE", fg: MINT_DARK },
    "en cours": { bg: "#FFF4E0", fg: "#C77A0A" },
    "planifié": { bg: "#EAF1FB", fg: "#2563C9" },
  };

  const tousTravaux = LOTS.flatMap(l => (l.travaux || []).map(t => ({ ...t, lotId: l.id, lotAdresse: l.adresse, lotVille: l.ville })));
  const travaux = lotFiltre === "tous" ? tousTravaux : tousTravaux.filter(t => t.lotId === lotFiltre);
  const totalAnnee = travaux.reduce((s, t) => s + t.montant, 0);
  const deductibles = travaux.filter(t => t.deductible).reduce((s, t) => s + t.montant, 0);

  function ajouterFavori() {
    if (!nouveauMetier.trim() || !nouveauNom.trim()) return;
    setFavoris(f => [...f, { metier: nouveauMetier, nom: nouveauNom, note: "Nouveau — pas encore noté" }]);
    setNouveauMetier(""); setNouveauNom(""); setAjoutFavori(false);
    onToast("Artisan favori ajouté");
  }

  const inputStyle = { width: "100%", border: "1px solid #EAEEF1", borderRadius: 10, padding: "10px 13px",
    fontSize: 14, outline: "none", color: NAVY, boxSizing: "border-box", fontFamily: "inherit" };

  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 14, marginBottom: 22 }}>
        <div>
          <h1 style={{ fontSize: 24, fontWeight: 700, color: NAVY, margin: "0 0 4px" }}>Suivi des travaux</h1>
          <p style={{ color: "#67717E", fontSize: 14.5, margin: 0 }}>
            Toutes les interventions sur votre patrimoine, lot par lot, avec factures et photos horodatées.</p>
        </div>
        <select value={lotFiltre} onChange={e => setLotFiltre(e.target.value)} style={{ ...inputStyle, width: "auto", cursor: "pointer" }}>
          <option value="tous">Tous les lots</option>
          {LOTS.map(l => <option key={l.id} value={l.id}>{l.adresse}</option>)}
        </select>
      </div>

      {/* Récapitulatif */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(170px, 1fr))", gap: 14, marginBottom: 24 }}>
        {[
          { label: "Interventions", val: travaux.length, sub: lotFiltre === "tous" ? "tous lots confondus" : "sur ce lot" },
          { label: "Total engagé", val: `${totalAnnee.toLocaleString("fr-FR")} €`, sub: "12 derniers mois" },
          { label: "Charges déductibles", val: `${deductibles.toLocaleString("fr-FR")} €`, sub: "entretien & réparation" },
        ].map(k => (
          <div key={k.label} style={{ background: "white", borderRadius: 14, border: "1px solid #EDF1F4", padding: 18 }}>
            <div style={{ fontSize: 22, fontWeight: 700, color: NAVY }}>{k.val}</div>
            <div style={{ fontSize: 13, color: "#67717E" }}>{k.label}</div>
            <div style={{ fontSize: 11.5, color: "#9AA5B1", marginTop: 2 }}>{k.sub}</div>
          </div>
        ))}
      </div>

      {/* Artisans favoris */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 22, marginBottom: 24 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 4, flexWrap: "wrap", gap: 8 }}>
          <h3 style={{ fontSize: 15, fontWeight: 700, color: NAVY, margin: 0, display: "flex", alignItems: "center", gap: 8 }}>
            <Star size={17} color={NAVY} /> Mes artisans favoris</h3>
          <div style={{ display: "flex", gap: 8 }}>
            <button onClick={() => setContact(true)} style={{ background: BG, border: "none", borderRadius: 9,
              padding: "8px 13px", fontSize: 12.5, fontWeight: 600, color: NAVY, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6 }}>
              <MapPin size={14} /> Trouver un artisan</button>
            <button onClick={() => setAjoutFavori(true)} style={{ background: NAVY, border: "none", borderRadius: 9,
              padding: "8px 13px", fontSize: 12.5, fontWeight: 600, color: "white", cursor: "pointer",
              display: "flex", alignItems: "center", gap: 6 }}>
              <Plus size={14} /> Ajouter un favori</button>
          </div>
        </div>
        <p style={{ fontSize: 12.5, color: "#9AA5B1", margin: "0 0 16px" }}>
          Retrouvez ici l'artisan que vous sollicitez habituellement selon le type de travaux — plus besoin d'en rechercher un nouveau à chaque intervention.</p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(230px, 1fr))", gap: 12 }}>
          {favoris.map((a, i) => (
            <div key={i} style={{ background: BG, borderRadius: 12, padding: 14, display: "flex", gap: 12, alignItems: "center" }}>
              <div style={{ width: 40, height: 40, borderRadius: 10, background: "white", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Wrench size={19} color="#2563C9" /></div>
              <div style={{ minWidth: 0 }}>
                <div style={{ fontSize: 11.5, color: "#9AA5B1", fontWeight: 600 }}>{a.metier}</div>
                <div style={{ fontSize: 13.5, fontWeight: 700, color: NAVY, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{a.nom}</div>
                <div style={{ fontSize: 11, color: "#9AA5B1" }}>⭐ {a.note}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {travaux.length === 0 && (
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 40, textAlign: "center" }}>
          <Hammer size={40} color="#C7CFD8" style={{ marginBottom: 12 }} />
          <p style={{ color: "#67717E", fontSize: 14.5, margin: 0 }}>Aucun travail enregistré pour cette sélection.</p>
        </div>
      )}

      {travaux.map((t, i) => {
        const ss = statutStyle[t.statut];
        return (
        <div key={i} style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 22, marginBottom: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: 10, marginBottom: 6 }}>
            <div style={{ display: "flex", gap: 13, alignItems: "center" }}>
              <div style={{ width: 44, height: 44, borderRadius: 11, background: ss.bg,
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Hammer size={21} color={ss.fg} /></div>
              <div>
                <div style={{ fontSize: 15.5, fontWeight: 700, color: NAVY }}>{t.titre}</div>
                <div style={{ fontSize: 12.5, color: "#9AA5B1" }}>{t.artisan}</div>
              </div>
            </div>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ background: ss.bg, color: ss.fg, borderRadius: 999, padding: "4px 12px",
                fontSize: 12, fontWeight: 700, textTransform: "capitalize" }}>{t.statut}</span>
              <span style={{ fontSize: 15, fontWeight: 700, color: NAVY }}>{t.montant.toLocaleString("fr-FR")} €</span>
            </div>
          </div>
          <div style={{ fontSize: 12, color: "#2563C9", fontWeight: 600, marginBottom: 14, display: "flex", alignItems: "center", gap: 6 }}>
            <Building2 size={13} /> {t.lotAdresse}, {t.lotVille}
          </div>

          {/* Timeline datée */}
          <div style={{ borderLeft: "2px solid #EDF1F4", marginLeft: 21, paddingLeft: 22, marginBottom: 14 }}>
            {t.etapes.map((e, j) => (
              <div key={j} style={{ position: "relative", paddingBottom: j < t.etapes.length - 1 ? 14 : 0 }}>
                <span style={{ position: "absolute", left: -28, top: 4, width: 10, height: 10, borderRadius: 999,
                  background: j === t.etapes.length - 1 && t.statut !== "terminé" ? "#FFF4E0" : MINT,
                  border: j === t.etapes.length - 1 && t.statut !== "terminé" ? "2px solid #C77A0A" : "none" }} />
                <div style={{ fontSize: 11.5, color: "#9AA5B1", fontWeight: 600 }}>{e.date}</div>
                <div style={{ fontSize: 13.5, color: NAVY }}>{e.texte}</div>
              </div>
            ))}
          </div>

          {/* Pièces jointes : facture + photos */}
          <div style={{ display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
            {t.facture ? (
              <button onClick={() => onToast("Fichier simulé — non disponible en version démo")} style={{
                display: "flex", alignItems: "center", gap: 8, background: "#EAF1FB", border: "none",
                borderRadius: 10, padding: "9px 14px", fontSize: 12.5, fontWeight: 600, color: "#2563C9", cursor: "pointer" }}>
                <Receipt size={15} /> {t.facture}</button>
            ) : (
              <span style={{ display: "flex", alignItems: "center", gap: 8, background: BG,
                borderRadius: 10, padding: "9px 14px", fontSize: 12.5, fontWeight: 500, color: "#9AA5B1" }}>
                <Receipt size={15} /> Facture en attente</span>
            )}
            {t.photos > 0 && (
              <span style={{ display: "flex", alignItems: "center", gap: 8, background: BG,
                borderRadius: 10, padding: "9px 14px", fontSize: 12.5, fontWeight: 600, color: NAVY }}>
                <Camera size={15} /> {t.photos} photo{t.photos > 1 ? "s" : ""}</span>
            )}
            {t.deductible && (
              <span style={{ display: "flex", alignItems: "center", gap: 6, background: "#E7F8EE",
                borderRadius: 10, padding: "9px 14px", fontSize: 12.5, fontWeight: 600, color: MINT_DARK }}>
                <Check size={14} /> Charge déductible</span>
            )}
          </div>
        </div>
        );
      })}

      <button onClick={() => onToast("Nouveau suivi de travaux créé (démo)")} style={{
        width: "100%", background: "white", border: `1.5px dashed #C7CFD8`, borderRadius: 14,
        padding: "15px", fontSize: 14, fontWeight: 600, color: "#67717E", cursor: "pointer",
        display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
        <Plus size={17} /> Déclarer de nouveaux travaux</button>

      {/* Modale : trouver un artisan */}
      {contact && (
        <Modal onClose={() => setContact(false)} title="Trouver un artisan à proximité">
          <p style={{ fontSize: 14, color: "#67717E", margin: "0 0 16px", lineHeight: 1.5 }}>
            Recherchez un artisan qualifié autour de vos biens, et ajoutez-le à vos favoris pour le retrouver facilement la prochaine fois.</p>
          <a href="https://www.google.com/maps/search/artisan+proximité" target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 12, background: "#EAF1FB", borderRadius: 12,
            padding: "14px 16px", marginBottom: 12, textDecoration: "none", border: "1px solid #D6E4F7" }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: "white",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <MapPin size={20} color="#2563C9" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#2563C9" }}>Voir les artisans sur Google Maps</div>
              <div style={{ fontSize: 12, color: "#5B7FB0" }}>Ouvre la carte des artisans autour de vos biens</div>
            </div>
            <ExternalLink size={17} color="#2563C9" />
          </a>
          <button onClick={() => setContact(false)} style={{ width: "100%", background: BG, color: NAVY, border: "none",
            borderRadius: 11, padding: "12px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Fermer</button>
        </Modal>
      )}

      {/* Modale : ajouter un artisan favori */}
      {ajoutFavori && (
        <Modal onClose={() => setAjoutFavori(false)} title="Ajouter un artisan favori">
          <div style={{ marginBottom: 14 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "#67717E", display: "block", marginBottom: 6 }}>Type de travaux</label>
            <input value={nouveauMetier} onChange={e => setNouveauMetier(e.target.value)} placeholder="Ex : Électricité"
              style={inputStyle} />
          </div>
          <div style={{ marginBottom: 20 }}>
            <label style={{ fontSize: 12, fontWeight: 600, color: "#67717E", display: "block", marginBottom: 6 }}>Nom de l'artisan</label>
            <input value={nouveauNom} onChange={e => setNouveauNom(e.target.value)} placeholder="Ex : Elecpro33"
              style={inputStyle} />
          </div>
          <button onClick={ajouterFavori} style={{ width: "100%", background: MINT, color: NAVY, border: "none",
            borderRadius: 11, padding: "13px", fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Ajouter aux favoris</button>
        </Modal>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN 3 — CANDIDATURES
// ---------------------------------------------------------------------------
function Candidatures({ onToast }) {
  const [dossier, setDossier] = useState(null);
  const [selected, setSelected] = useState([]);
  const [compare, setCompare] = useState(false);

  function toggleSelect(id) {
    setSelected(s => s.includes(id) ? s.filter(x => x !== id) : s.length < 3 ? [...s, id] : s);
  }
  const selectedCandidats = CANDIDATS.filter(c => selected.includes(c.id));

  return (
    <div>
      <div style={{ marginBottom: 6 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: NAVY, margin: "0 0 4px" }}>Candidatures</h1>
        <p style={{ color: "#67717E", fontSize: 14.5, margin: 0 }}>
          <span style={{ fontWeight: 600, color: NAVY }}>22 rue Vital-Carles, Talence</span> · 3 dossiers reçus pour ce lot bientôt disponible
        </p>
      </div>

      <div style={{ display: "flex", justifyContent: "flex-end", margin: "18px 0" }}>
        <span style={{ fontSize: 13, color: "#9AA5B1" }}>
          Sélectionnez jusqu'à 3 candidats pour les comparer</span>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(300px, 1fr))", gap: 16 }}>
        {CANDIDATS.map(c => {
          const isSel = selected.includes(c.id);
          return (
            <div key={c.id} style={{ background: "white", borderRadius: 16,
              border: isSel ? `2px solid ${MINT}` : "1px solid #EDF1F4", padding: 20, position: "relative" }}>
              <label style={{ position: "absolute", top: 16, right: 16, cursor: "pointer" }}>
                <input type="checkbox" checked={isSel} onChange={() => toggleSelect(c.id)}
                  style={{ width: 18, height: 18, accentColor: MINT_DARK, cursor: "pointer" }} />
              </label>
              <div style={{ display: "flex", alignItems: "center", gap: 13, marginBottom: 16 }}>
                <div style={{ width: 46, height: 46, borderRadius: 999, background: NAVY, color: "white",
                  display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 16 }}>
                  {c.initiales}</div>
                <div>
                  <div style={{ fontSize: 15.5, fontWeight: 600, color: NAVY }}>{c.nom}</div>
                  <div style={{ fontSize: 12.5, color: "#9AA5B1" }}>{c.poste}</div>
                </div>
              </div>
              <div style={{ marginBottom: 16 }}><ScoreBadge score={c.score} niveau={c.niveau} /></div>
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginBottom: 18 }}>
                {[["Contrat", c.contrat], ["Revenus", `${c.revenus} €`], ["Ratio loyer", c.ratio],
                  ["Garant", c.garant ? "Oui" : "Non"]].map(([k, v]) => (
                  <div key={k} style={{ background: BG, borderRadius: 9, padding: "8px 11px" }}>
                    <div style={{ fontSize: 11, color: "#9AA5B1" }}>{k}</div>
                    <div style={{ fontSize: 13.5, fontWeight: 600, color: NAVY }}>{v}</div>
                  </div>
                ))}
              </div>
              <button onClick={() => setDossier(c)} style={{ width: "100%", background: BG, border: "none",
                borderRadius: 11, padding: "11px", fontSize: 13.5, fontWeight: 600, color: NAVY, cursor: "pointer",
                display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                Voir le dossier complet <ChevronRight size={16} /></button>
            </div>
          );
        })}
      </div>

      {/* Bouton comparer flottant */}
      {selected.length >= 2 && (
        <button onClick={() => setCompare(true)} style={{
          position: "fixed", bottom: 28, left: "50%", transform: "translateX(-50%)", background: NAVY,
          color: "white", border: "none", borderRadius: 999, padding: "14px 26px", fontSize: 14.5, fontWeight: 600,
          cursor: "pointer", boxShadow: "0 12px 32px rgba(10,25,47,0.3)", display: "flex", alignItems: "center",
          gap: 10, zIndex: 90 }}>
          <Users size={18} /> Comparer {selected.length} candidats
        </button>
      )}

      {/* Modale dossier */}
      {dossier && (
        <Modal onClose={() => setDossier(null)} title={`Dossier — ${dossier.nom}`}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, background: "#E7F8EE", borderRadius: 11,
            padding: "12px 16px", marginBottom: 20 }}>
            <ShieldCheck size={20} color={MINT_DARK} />
            <div>
              <div style={{ fontSize: 14, fontWeight: 600, color: NAVY }}>Vérification effectuée</div>
              <div style={{ fontSize: 12.5, color: "#67717E" }}>Pièces contrôlées via notre prestataire de vérification agréé</div>
            </div>
          </div>
          <div style={{ display: "flex", gap: 20, marginBottom: 20, flexWrap: "wrap" }}>
            <div><div style={{ fontSize: 12, color: "#9AA5B1" }}>Score de fiabilité</div>
              <div style={{ marginTop: 4 }}><ScoreBadge score={dossier.score} niveau={dossier.niveau} /></div></div>
            <div><div style={{ fontSize: 12, color: "#9AA5B1" }}>Revenus mensuels</div>
              <div style={{ fontSize: 16, fontWeight: 700, color: NAVY }}>{dossier.revenus} € <span style={{ fontSize: 12, fontWeight: 500, color: "#9AA5B1" }}>({dossier.ratio} le loyer)</span></div></div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 10 }}>Pièces déposées</div>
          {dossier.pieces.map((p, i) => (
            <div key={i} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 0",
              borderTop: i === 0 ? "none" : "1px solid #F1F4F6" }}>
              <CheckCircle2 size={17} color={MINT_DARK} />
              <span style={{ fontSize: 13.5, color: NAVY, flex: 1 }}>{p}</span>
              <span style={{ fontSize: 12, color: MINT_DARK, fontWeight: 600 }}>Vérifié</span>
            </div>
          ))}

          {/* Analyse du score */}
          <div style={{ marginTop: 20, marginBottom: dossier.piecesManquantes.length ? 16 : 0 }}>
            <div style={{ fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 10 }}>
              Analyse du score de fiabilité</div>
            {dossier.facteurs.map((f, i) => {
              const style = {
                positif: { icon: CheckCircle2, color: MINT_DARK },
                négatif: { icon: AlertCircle, color: "#D64545" },
                neutre: { icon: Info, color: "#C77A0A" },
              }[f.appreciation];
              const Icon = style.icon;
              return (
                <div key={i} style={{ display: "flex", gap: 10, padding: "8px 0",
                  borderTop: i === 0 ? "none" : "1px solid #F1F4F6" }}>
                  <Icon size={16} color={style.color} style={{ flexShrink: 0, marginTop: 1 }} />
                  <div>
                    <span style={{ fontSize: 13, fontWeight: 600, color: NAVY }}>{f.critere}</span>
                    <span style={{ fontSize: 12.5, color: "#67717E" }}> — {f.detail}</span>
                  </div>
                </div>
              );
            })}
          </div>

          {dossier.piecesManquantes.length > 0 && (
            <div style={{ background: "#FDEAEA", border: "1px solid #E8A0A0", borderRadius: 11, padding: "12px 16px" }}>
              <div style={{ fontSize: 12.5, fontWeight: 700, color: "#9E4444", marginBottom: 6 }}>
                Pour améliorer ce score, il manque :</div>
              {dossier.piecesManquantes.map((p, i) => (
                <div key={i} style={{ display: "flex", alignItems: "center", gap: 8, padding: "3px 0" }}>
                  <span style={{ width: 5, height: 5, borderRadius: 999, background: "#D64545", flexShrink: 0 }} />
                  <span style={{ fontSize: 12.5, color: "#9E4444" }}>{p}</span>
                </div>
              ))}
            </div>
          )}

          <div style={{ display: "flex", gap: 12, marginTop: 24 }}>
            <button onClick={() => { setDossier(null); onToast(`Dossier de ${dossier.nom} accepté — proposition de bail envoyée pour signature via Yousign`); }}
              style={{ flex: 1, background: MINT, color: NAVY, border: "none", borderRadius: 11, padding: "12px",
              fontSize: 14, fontWeight: 700, cursor: "pointer" }}>Retenir ce candidat</button>
            <button onClick={() => setDossier(null)} style={{ flex: 1, background: BG, color: NAVY, border: "none",
              borderRadius: 11, padding: "12px", fontSize: 14, fontWeight: 600, cursor: "pointer" }}>Fermer</button>
          </div>
        </Modal>
      )}

      {/* Modale comparaison */}
      {compare && (
        <Modal onClose={() => setCompare(false)} title="Comparaison des candidats" wide>
          <div style={{ overflowX: "auto" }}>
            <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13.5 }}>
              <thead>
                <tr>
                  <th style={{ textAlign: "left", padding: "10px 12px", color: "#9AA5B1", fontWeight: 500, fontSize: 12.5 }}>Critère</th>
                  {selectedCandidats.map(c => (
                    <th key={c.id} style={{ padding: "10px 12px", color: NAVY, fontWeight: 700 }}>{c.nom}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {[["Score", c => `${c.score}/100`], ["Contrat", c => c.contrat], ["Poste", c => c.poste],
                  ["Revenus", c => `${c.revenus} €`], ["Ratio / loyer", c => c.ratio],
                  ["Garant", c => c.garant ? "Oui" : "Non"]].map(([label, fn], i) => (
                  <tr key={label} style={{ borderTop: "1px solid #F1F4F6" }}>
                    <td style={{ padding: "12px", color: "#67717E" }}>{label}</td>
                    {selectedCandidats.map(c => (
                      <td key={c.id} style={{ padding: "12px", textAlign: "center", fontWeight: 600, color: NAVY }}>{fn(c)}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Modal>
      )}
    </div>
  );
}

function Modal({ children, onClose, title, wide }) {
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(10,25,47,0.55)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20, zIndex: 300 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: 18,
        maxWidth: wide ? 640 : 480, width: "100%", maxHeight: "88vh", overflowY: "auto",
        boxShadow: "0 24px 60px rgba(10,25,47,0.3)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px",
          borderBottom: "1px solid #EDF1F4", position: "sticky", top: 0, background: "white" }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, color: NAVY, margin: 0 }}>{title}</h2>
          <button onClick={onClose} style={{ background: BG, border: "none", borderRadius: 9, width: 34, height: 34,
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={18} color={NAVY} /></button>
        </div>
        <div style={{ padding: 24 }}>{children}</div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN 4 — MESSAGERIE
// ---------------------------------------------------------------------------
function Messagerie({ activeConv, onToast }) {
  const [current, setCurrent] = useState(activeConv || "conv1");
  const [intervention, setIntervention] = useState(false);
  const [draft, setDraft] = useState("");
  const conv = CONVERSATIONS.find(c => c.id === current);
  const [localMsgs, setLocalMsgs] = useState({});
  const msgs = [...conv.messages, ...(localMsgs[current] || [])];

  function sendMsg() {
    if (!draft.trim()) return;
    setLocalMsgs(m => ({ ...m, [current]: [...(m[current] || []), { de: "moi", texte: draft, heure: "À l'instant" }] }));
    setDraft("");
  }

  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: NAVY, margin: "0 0 20px" }}>Messagerie</h1>
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", overflow: "hidden",
        display: "grid", gridTemplateColumns: "300px 1fr", height: 560 }} className="imf-msg-grid">
        {/* Liste conversations */}
        <div style={{ borderRight: "1px solid #EDF1F4", overflowY: "auto" }} className="imf-conv-list">
          {CONVERSATIONS.map(c => (
            <button key={c.id} onClick={() => setCurrent(c.id)} style={{
              display: "flex", gap: 12, padding: "15px 16px", width: "100%", border: "none",
              borderBottom: "1px solid #F1F4F6", cursor: "pointer", textAlign: "left",
              background: current === c.id ? BG : "white", alignItems: "center" }}>
              <div style={{ width: 42, height: 42, borderRadius: 999, background: NAVY, color: "white", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 14 }}>
                {c.initiales}</div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                  <span style={{ fontSize: 14, fontWeight: 600, color: NAVY }}>{c.nom}</span>
                  <span style={{ fontSize: 11, color: "#9AA5B1" }}>{c.heure}</span>
                </div>
                <div style={{ fontSize: 12.5, color: "#9AA5B1", overflow: "hidden", textOverflow: "ellipsis",
                  whiteSpace: "nowrap", marginTop: 2 }}>{c.apercu}</div>
              </div>
              {c.nonlu && <span style={{ width: 9, height: 9, borderRadius: 999, background: MINT, flexShrink: 0 }} />}
            </button>
          ))}
        </div>

        {/* Fil */}
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ padding: "14px 20px", borderBottom: "1px solid #EDF1F4", display: "flex",
            justifyContent: "space-between", alignItems: "center" }}>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: NAVY }}>{conv.nom}</div>
              <div style={{ fontSize: 12, color: "#9AA5B1" }}>{conv.bien}</div>
            </div>
            <button onClick={() => setIntervention(true)} style={{ background: BG, border: "none", borderRadius: 9,
              padding: "8px 13px", fontSize: 13, fontWeight: 600, color: NAVY, cursor: "pointer",
              display: "flex", alignItems: "center", gap: 7 }}>
              <Wrench size={15} /> Programmer une intervention</button>
          </div>

          <div style={{ flex: 1, overflowY: "auto", padding: 20, background: BG, display: "flex",
            flexDirection: "column", gap: 12 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.de === "moi" ? "flex-end" : "flex-start" }}>
                {m.type === "image" ? (
                  <div style={{ maxWidth: "70%" }}>
                    <div style={{ background: "white", borderRadius: 14, padding: 8, border: "1px solid #EDF1F4" }}>
                      <div style={{ width: 200, height: 130, borderRadius: 9, background: "linear-gradient(135deg,#dbe4ec,#c3d0dc)",
                        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6 }}>
                        <ImageIcon size={28} color="#8A97A6" />
                        <span style={{ fontSize: 11.5, color: "#67717E", fontWeight: 500 }}>{m.nom}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 10.5, color: "#9AA5B1", marginTop: 4 }}>{m.heure}</div>
                  </div>
                ) : (
                  <div style={{ maxWidth: "70%" }}>
                    <div style={{ background: m.de === "moi" ? NAVY : "white", color: m.de === "moi" ? "white" : NAVY,
                      borderRadius: 14, padding: "11px 15px", fontSize: 14, lineHeight: 1.45,
                      border: m.de === "moi" ? "none" : "1px solid #EDF1F4" }}>{m.texte}</div>
                    <div style={{ fontSize: 10.5, color: "#9AA5B1", marginTop: 4,
                      textAlign: m.de === "moi" ? "right" : "left" }}>{m.heure}</div>
                  </div>
                )}
              </div>
            ))}
          </div>

          <div style={{ padding: 14, borderTop: "1px solid #EDF1F4", display: "flex", gap: 10, alignItems: "center" }}>
            <button style={{ background: "none", border: "none", cursor: "pointer" }}><Paperclip size={19} color="#9AA5B1" /></button>
            <input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMsg()}
              placeholder="Écrire un message…" style={{ flex: 1, border: "1px solid #EAEEF1", borderRadius: 11,
              padding: "11px 15px", fontSize: 14, outline: "none", color: NAVY }} />
            <button onClick={sendMsg} style={{ background: MINT, border: "none", borderRadius: 11, width: 42, height: 42,
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Send size={18} color={NAVY} /></button>
          </div>
        </div>
      </div>

      {intervention && (() => {
        const ville = (conv.bien.split(" ").slice(-1)[0]) || "Bordeaux";
        const metier = "chauffagiste";
        const mapsUrl = `https://www.google.com/maps/search/${encodeURIComponent(metier + " près de " + conv.bien)}`;
        const artisans = [
          { nom: "Bordeaux Chauffage Pro", meta: "Chauffagiste · 1,2 km · ⭐ 4,9 (127 avis)" },
          { nom: "Aquitaine Dépannage", meta: "Chauffagiste · 2,1 km · ⭐ 4,7 (89 avis)" },
          { nom: "Sud-Ouest Énergie", meta: "Chauffagiste · 3,4 km · ⭐ 4,8 (203 avis)" },
        ];
        return (
        <Modal onClose={() => setIntervention(false)} title="Programmer une intervention">
          <p style={{ fontSize: 14, color: "#67717E", margin: "0 0 16px", lineHeight: 1.5 }}>
            Artisans qualifiés à proximité de <span style={{ fontWeight: 600, color: NAVY }}>{conv.bien}</span>.
            Sélectionnez-en un, ou explorez toutes les options sur la carte.</p>

          <a href={mapsUrl} target="_blank" rel="noopener noreferrer"
            style={{ display: "flex", alignItems: "center", gap: 12, background: "#EAF1FB", borderRadius: 12,
            padding: "14px 16px", marginBottom: 18, textDecoration: "none", border: "1px solid #D6E4F7" }}>
            <div style={{ width: 42, height: 42, borderRadius: 10, background: "white",
              display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
              <MapPin size={20} color="#2563C9" /></div>
            <div style={{ flex: 1 }}>
              <div style={{ fontSize: 14, fontWeight: 600, color: "#2563C9" }}>Voir les artisans sur Google Maps</div>
              <div style={{ fontSize: 12, color: "#5B7FB0" }}>Ouvre la carte des {metier}s autour du bien</div>
            </div>
            <ExternalLink size={17} color="#2563C9" />
          </a>

          <div style={{ fontSize: 12.5, fontWeight: 600, color: "#9AA5B1", marginBottom: 8, textTransform: "uppercase", letterSpacing: 0.4 }}>Suggestions</div>
          {artisans.map((a, i) => (
            <div key={i} style={{ background: BG, borderRadius: 12, padding: 14, display: "flex", alignItems: "center",
              gap: 13, marginBottom: 10 }}>
              <div style={{ width: 42, height: 42, borderRadius: 10, background: "#EAF1FB",
                display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                <Wrench size={20} color="#2563C9" /></div>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 14.5, fontWeight: 600, color: NAVY }}>{a.nom}</div>
                <div style={{ fontSize: 12, color: "#9AA5B1" }}>{a.meta}</div>
              </div>
              <button onClick={() => { setIntervention(false); onToast(`Demande d'intervention envoyée à ${a.nom}`); }}
                style={{ background: MINT, color: NAVY, border: "none", borderRadius: 9, padding: "8px 13px",
                fontSize: 13, fontWeight: 700, cursor: "pointer", whiteSpace: "nowrap" }}>Contacter</button>
            </div>
          ))}
        </Modal>
        );
      })()}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN 5 — ABONNEMENT
// ---------------------------------------------------------------------------
function Abonnement() {
  return (
    <div>
      <h1 style={{ fontSize: 24, fontWeight: 700, color: NAVY, margin: "0 0 20px" }}>Mon abonnement</h1>

      <div style={{ background: `linear-gradient(135deg, ${NAVY}, #17324f)`, borderRadius: 18, padding: 28,
        color: "white", marginBottom: 20, position: "relative", overflow: "hidden" }}>
        <div style={{ position: "absolute", width: 200, height: 200, borderRadius: "50%",
          background: "radial-gradient(circle, rgba(74,222,128,0.2), transparent 70%)", top: -60, right: -40 }} />
        <div style={{ position: "relative" }}>
          <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "rgba(74,222,128,0.15)",
            border: "1px solid rgba(74,222,128,0.35)", borderRadius: 999, padding: "5px 12px", marginBottom: 16 }}>
            <Sparkles size={13} color={MINT} />
            <span style={{ color: MINT, fontSize: 12.5, fontWeight: 600 }}>1 mois offert — il vous reste 17 jours</span>
          </div>
          <div style={{ fontSize: 14, color: "rgba(255,255,255,0.7)" }}>Pack SCI / Multi-propriétaire</div>
          <div style={{ fontSize: 34, fontWeight: 700, margin: "4px 0 2px" }}>25 € <span style={{ fontSize: 16, fontWeight: 500, color: "rgba(255,255,255,0.6)" }}>/ mois</span></div>
          <div style={{ fontSize: 13.5, color: "rgba(255,255,255,0.6)" }}>4 lots actifs · forfait jusqu'à 5 lots inclus</div>

          <div style={{ marginTop: 20, background: "rgba(255,255,255,0.08)", borderRadius: 10, height: 8, overflow: "hidden" }}>
            <div style={{ width: "52%", height: "100%", background: MINT, borderRadius: 10 }} />
          </div>
          <div style={{ fontSize: 12, color: "rgba(255,255,255,0.55)", marginTop: 8 }}>
            Période d'essai — première facturation le 20 décembre 2025</div>
        </div>
      </div>

      {/* Moyen de paiement — Stripe */}
      <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 20, marginBottom: 20,
        display: "flex", alignItems: "center", gap: 14, flexWrap: "wrap" }}>
        <div style={{ width: 44, height: 44, borderRadius: 11, background: "#EAF1FB", flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center" }}>
          <CreditCard size={21} color="#635BFF" /></div>
        <div style={{ flex: 1, minWidth: 200 }}>
          <div style={{ fontSize: 14.5, fontWeight: 700, color: NAVY }}>
            Paiement sécurisé par <span style={{ color: "#635BFF" }}>Stripe</span></div>
          <div style={{ fontSize: 12.5, color: "#67717E", marginTop: 2 }}>
            Carte Visa •••• 4242 · Prélèvement automatique mensuel · Résiliable à tout moment</div>
        </div>
        <button onClick={() => {}} style={{ background: BG, border: "none", borderRadius: 10, padding: "10px 15px",
          fontSize: 13, fontWeight: 600, color: NAVY, cursor: "pointer", whiteSpace: "nowrap" }}>
          Modifier le moyen de paiement</button>
      </div>

      {/* Comparatif formules */}
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 16 }} className="imf-dash-grid">
        <div style={{ background: "white", borderRadius: 16, border: `2px solid ${MINT}`, padding: 22, position: "relative" }}>
          <span style={{ position: "absolute", top: -11, left: 20, background: MINT, color: NAVY, fontSize: 11.5,
            fontWeight: 700, borderRadius: 999, padding: "3px 12px" }}>FORMULE ACTUELLE</span>
          <div style={{ fontSize: 16, fontWeight: 700, color: NAVY, marginBottom: 4 }}>Pack SCI / Multi-propriétaire</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: NAVY }}>25 € <span style={{ fontSize: 13, fontWeight: 500, color: "#9AA5B1" }}>/ mois · jusqu'à 5 lots</span></div>
          <div style={{ marginTop: 16 }}>
            {["Pilotage multi-biens illimité", "Gestion fiscale intégrée & assistée", "Veille juridique en continu", "Quittances, baux & EDL automatisés", "Support prioritaire"].map(f => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 9, padding: "7px 0" }}>
                <Check size={16} color={MINT_DARK} /><span style={{ fontSize: 13.5, color: "#67717E" }}>{f}</span>
              </div>
            ))}
          </div>
        </div>

        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 22 }}>
          <div style={{ fontSize: 16, fontWeight: 700, color: NAVY, marginBottom: 4 }}>Propriétaire</div>
          <div style={{ fontSize: 26, fontWeight: 700, color: NAVY }}>10 € <span style={{ fontSize: 13, fontWeight: 500, color: "#9AA5B1" }}>/ lot / mois</span></div>
          <div style={{ marginTop: 16 }}>
            {["Quittances automatiques", "Baux conformes loi Alur", "Messagerie & documents", "Relances automatiques"].map(f => (
              <div key={f} style={{ display: "flex", alignItems: "center", gap: 9, padding: "7px 0" }}>
                <Check size={16} color={MINT_DARK} /><span style={{ fontSize: 13.5, color: "#67717E" }}>{f}</span>
              </div>
            ))}
          </div>
          <button style={{ marginTop: 16, width: "100%", background: BG, border: "none", borderRadius: 11,
            padding: "11px", fontSize: 13.5, fontWeight: 600, color: NAVY, cursor: "pointer" }}>
            Revenir à la formule simple</button>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN — GESTION / FISCALITÉ
// ---------------------------------------------------------------------------

// ===========================================================================
// MODULE GESTION — FISCALITÉ  (droit en vigueur : LF 2026, LFSS 2026, LF 2025,
// loi Le Meur 2024-1039)  — explorateur de régimes, simulateur annuel,
// assistant déclaration, suivi des crédits et veille juridique.
// ===========================================================================

// --- Paramètres fiscaux à jour --------------------------------------------
const BAREME_IR_2026 = [
  { min: 0, max: 11600, taux: 0 },
  { min: 11600, max: 29579, taux: 0.11 },
  { min: 29579, max: 84577, taux: 0.30 },
  { min: 84577, max: 181917, taux: 0.41 },
  { min: 181917, max: Infinity, taux: 0.45 },
];
const PS_NU = 0.172;           // Location nue / revenus fonciers — CSG maintenue à 9,2 % (exception LFSS 2026)
const PS_MEUBLE = 0.186;       // Location meublée (BIC) — CSG portée à 10,6 % par la LFSS 2026
const PS_PLUSVALUE = 0.172;    // Plus-values immobilières des particuliers
const CSG_DEDUCTIBLE = 0.068;  // Fraction de CSG déductible du revenu global (régimes au réel)
const DEFICIT_FONCIER_PLAFOND = 10700;

const eur = (n) => Math.round(n).toLocaleString("fr-FR") + " €";
const pct = (n) => (n * 100).toLocaleString("fr-FR", { maximumFractionDigits: 1 }) + " %";

function irBareme(revenuParPart) {
  let ir = 0;
  for (const t of BAREME_IR_2026) {
    if (revenuParPart > t.min) ir += (Math.min(revenuParPart, t.max) - t.min) * t.taux;
  }
  return ir;
}
function tmiPour(revenuParPart) {
  let tmi = 0;
  for (const t of BAREME_IR_2026) if (revenuParPart > t.min) tmi = t.taux;
  return tmi;
}
function calcIS(benefice) {
  if (benefice <= 0) return 0;
  const t1 = Math.min(benefice, 42500);
  return t1 * 0.15 + Math.max(0, benefice - 42500) * 0.25;
}

// --- Briques visuelles réutilisables --------------------------------------
const CARD = { background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 22 };

function SectionTitle({ icon: Icon, titre, sous, right }) {
  return (
    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start",
      gap: 12, flexWrap: "wrap", marginBottom: 16 }}>
      <div style={{ display: "flex", gap: 11, alignItems: "flex-start" }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: "#F2FBF6", flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center" }}>
          <Icon size={17} color={MINT_DARK} />
        </div>
        <div>
          <h3 style={{ fontSize: 15.5, fontWeight: 700, color: NAVY, margin: 0 }}>{titre}</h3>
          {sous && <p style={{ fontSize: 12.5, color: "#9AA5B1", margin: "3px 0 0", lineHeight: 1.45 }}>{sous}</p>}
        </div>
      </div>
      {right}
    </div>
  );
}

// Encadré pédagogique « en clair » — la promesse Immofacile
function EnClair({ children, ton = "mint" }) {
  const tons = {
    mint: { bg: "#F2FBF6", bd: "#CDEFDD", tx: "#2E6B48", ic: MINT_DARK },
    bleu: { bg: "#EEF3FC", bd: "#CFDDF5", tx: "#31527F", ic: "#2563C9" },
    ambre: { bg: "#FFF8EC", bd: "#F0D9BC", tx: "#8a5c14", ic: "#C77A0A" },
  }[ton];
  return (
    <div style={{ background: tons.bg, border: `1px solid ${tons.bd}`, borderRadius: 11,
      padding: "11px 14px", display: "flex", gap: 9, alignItems: "flex-start" }}>
      <Lightbulb size={15} color={tons.ic} style={{ flexShrink: 0, marginTop: 1 }} />
      <div style={{ fontSize: 12.5, color: tons.tx, lineHeight: 1.5 }}>
        <strong style={{ fontWeight: 700 }}>En clair — </strong>{children}
      </div>
    </div>
  );
}

function Kpi({ label, valeur, sous, accent, dark }) {
  return (
    <div style={{
      background: dark ? NAVY : "white", borderRadius: 13,
      border: dark ? "none" : "1px solid #EDF1F4", padding: "14px 16px", minWidth: 0,
    }}>
      <div style={{ fontSize: 11.5, color: dark ? "rgba(255,255,255,0.6)" : "#9AA5B1", fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 20, fontWeight: 700, marginTop: 3,
        color: dark ? "white" : accent || NAVY, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{valeur}</div>
      {sous && <div style={{ fontSize: 11.5, color: dark ? "rgba(255,255,255,0.55)" : "#9AA5B1", marginTop: 2 }}>{sous}</div>}
    </div>
  );
}

// --- Données : crédits immobiliers du portefeuille (démo) ------------------
const CREDITS = [
  { bien: "14 rue des Lilas, Bordeaux", capital: 142000, emprunte: 185000, taux: 1.85,
    mensualite: 640, restantes: 168, total: 240, fin: "11/2039", assurance: 28 },
  { bien: "3 cours d'Albret, Bordeaux", capital: 96500, emprunte: 138000, taux: 3.40,
    mensualite: 720, restantes: 142, total: 216, fin: "01/2038", assurance: 34 },
];

// --- Base documentaire : statuts juridiques (baux) -------------------------
const BAUX = [
  { nom: "Bail d'habitation nu", duree: "3 ans (6 ans si bailleur société)", cat: "Habitation",
    clair: "Le bail classique du logement vide. Le plus stable, le moins de gestion — mais fiscalement le moins souple.",
    detail: "Résidence principale du locataire, logement non meublé. Reconduction tacite, préavis locataire 1 mois en zone tendue / 3 mois ailleurs, dépôt de garantie 1 mois. Revenus imposés en revenus fonciers.",
    base: "Loi n° 89-462 du 6/7/1989" },
  { nom: "Bail d'habitation meublé", duree: "1 an reconductible", cat: "Habitation",
    clair: "Vous équipez le logement, le loyer est plus élevé et vous basculez en BIC — avec l'amortissement à la clé.",
    detail: "Logement décent équipé du mobilier de l'art. 25-4. Dépôt 2 mois, préavis locataire 1 mois. Revenus imposés en BIC (statut LMNP ou LMP).",
    base: "Loi 89-462, art. 25-3 à 25-11" },
  { nom: "Bail mobilité", duree: "1 à 10 mois, non renouvelable", cat: "Habitation",
    clair: "Le bail court pour un locataire de passage (mission, formation). Aucun dépôt de garantie possible.",
    detail: "Meublé, public en mobilité (études, mission, formation). Aucun dépôt de garantie possible ; caution Visale admise. Revenus BIC.",
    base: "Loi ELAN n° 2018-1021, art. 25-12 s." },
  { nom: "Bail étudiant meublé", duree: "9 mois, non tacitement reconductible", cat: "Habitation",
    clair: "Calé sur l'année universitaire : le bail s'arrête tout seul, sans congé à donner.",
    detail: "Réservé à l'étudiant, meublé, sans reconduction automatique. Souplesse pour caler la location sur l'année universitaire. Revenus BIC.",
    base: "Loi 89-462, art. 25-7" },
  { nom: "Bail commercial « 3/6/9 »", duree: "9 ans, résiliation triennale", cat: "Professionnel",
    clair: "Pour un local commercial. Revenu long terme, mais le locataire acquiert un vrai droit au renouvellement.",
    detail: "Locaux affectés à une activité commerciale/artisanale. Droit au renouvellement (propriété commerciale) et indemnité d'éviction. Loyer révisé à l'ILC. Revenus fonciers (bailleur personne physique) ou BIC (société).",
    base: "C. commerce, art. L.145-1 s." },
  { nom: "Bail commercial ferme", duree: "Engagement ferme (souvent > 9 ans)", cat: "Professionnel",
    clair: "Le locataire renonce à partir tous les 3 ans : vous sécurisez le revenu, souvent contre un loyer négocié.",
    detail: "Bail commercial dont le preneur renonce à la faculté de résiliation triennale : sécurise le revenu du bailleur sur toute la période ferme. Contrepartie fréquente : loyer plus négocié.",
    base: "C. commerce, art. L.145-4" },
  { nom: "Bail dérogatoire / précaire", duree: "≤ 3 ans (cumul)", cat: "Professionnel",
    clair: "Un essai court hors statut commercial. Attention : au-delà de 3 ans, il se transforme d'office en 3/6/9.",
    detail: "Hors statut des baux commerciaux : n'ouvre ni droit au renouvellement ni propriété commerciale. Au-delà de 3 ans, requalification automatique en 3/6/9.",
    base: "C. commerce, art. L.145-5" },
  { nom: "Bail professionnel", duree: "6 ans", cat: "Professionnel",
    clair: "Pour les professions libérales (médecin, avocat…). Plus souple que le bail commercial.",
    detail: "Professions libérales / non commerciales. Préavis bailleur 6 mois, résiliation libre du locataire. Revenus fonciers.",
    base: "Loi n° 86-1290, art. 57 A" },
  { nom: "Bail rural / agricole", duree: "9 ans minimum", cat: "Spécifique",
    clair: "Terres et bâtiments agricoles. Statut très protecteur du fermier, loyer encadré par le préfet.",
    detail: "Statut du fermage : exploitation agricole, droit de préemption du preneur, encadrement du fermage par arrêté préfectoral. Revenus fonciers.",
    base: "Code rural, art. L.411-1 s." },
  { nom: "Convention d'occupation précaire", duree: "Liée à un événement", cat: "Spécifique",
    clair: "Solution d'attente (bien en vente, en travaux). La précarité doit être réelle, sinon requalification.",
    detail: "Occupation justifiée par une précarité objective (bien en attente de vente, de démolition…). Redevance modique, hors statut protecteur. Requalification si la précarité n'est pas réelle.",
    base: "Jurisprudence — hors statuts légaux" },
];

// --- Base documentaire : régimes fiscaux personne physique -----------------
const REGIMES_PP = [
  { id: "micro_foncier", nom: "Micro-foncier", mode: "Location nue",
    seuil: "Recettes ≤ 15 000 €/an", meca: "Abattement forfaitaire de 30 %",
    forms: "2042 (case 4BE)", ps: "17,2 %",
    clair: "Vous déclarez vos loyers, le fisc retire 30 % automatiquement. Zéro paperasse — mais zéro déduction.",
    pour: "Petits loyers, bien sans crédit, peu de charges.",
    contre: "Dès que charges + intérêts dépassent 30 % des loyers, vous payez trop.",
    detail: "Régime par défaut de la location nue sous le seuil. L'abattement de 30 % couvre toutes les charges : aucune déduction réelle, aucune obligation comptable. Sous-optimal dès que les charges réelles + intérêts dépassent 30 % des loyers.",
    base: "CGI, art. 32" },
  { id: "reel_foncier", nom: "Réel foncier", mode: "Location nue",
    seuil: "Sur option, ou obligatoire > 15 000 €", meca: "Charges réelles + intérêts déductibles",
    forms: "2044 (+ 2042)", ps: "17,2 %",
    clair: "Vous déduisez vos vraies dépenses : taxe foncière, travaux, intérêts d'emprunt. Si ça dépasse les loyers, vous créez du déficit qui baisse votre impôt global.",
    pour: "Bien à crédit, travaux, charges élevées.",
    contre: "Option irrévocable 3 ans, comptabilité à tenir.",
    detail: "Déduction des charges réelles (taxe foncière, assurance, gestion, copropriété, travaux d'entretien/réparation/amélioration) et des intérêts d'emprunt. Déficit foncier imputable sur le revenu global jusqu'à 10 700 €/an (hors intérêts) — 21 400 € pour la rénovation énergétique d'une passoire portée à ≥ E. CSG déductible de 6,8 % l'année suivante.",
    base: "CGI, art. 31 & 156" },
  { id: "lmnp_micro", nom: "Micro-BIC LMNP — longue durée", mode: "Location meublée",
    seuil: "Recettes ≤ 77 700 €/an", meca: "Abattement forfaitaire de 50 %",
    forms: "2042-C-PRO", ps: "18,6 %",
    clair: "Le meublé version simple : la moitié de vos loyers échappe à l'impôt, sans justificatif.",
    pour: "Meublé sans crédit, gestion allégée.",
    contre: "Pas d'amortissement : presque toujours battu par le réel s'il y a un emprunt.",
    detail: "Meublé à usage de résidence principale du locataire. Abattement de 50 % (minimum 305 €). Simple, mais pas d'amortissement : presque toujours battu par le réel dès qu'il y a un emprunt.",
    base: "CGI, art. 50-0" },
  { id: "tourisme_classe", nom: "Micro-BIC — meublé de tourisme classé", mode: "Location meublée courte durée",
    seuil: "Recettes ≤ 77 700 €/an", meca: "Abattement de 50 %",
    forms: "2042-C-PRO", ps: "18,6 %",
    clair: "Faire classer votre location saisonnière (200-400 €) fait passer votre plafond de 15 000 à 77 700 € et votre abattement de 30 à 50 %. Le meilleur rapport effort/gain du moment.",
    pour: "Location saisonnière régulière.",
    contre: "Démarche de classement à renouveler (5 ans).",
    detail: "Depuis la loi Le Meur (revenus 2025), le classement (Atout France, 1 à 5 étoiles) conserve le seuil de 77 700 € et l'abattement de 50 %, contre 15 000 € / 30 % pour le non-classé. Faire classer le bien (200-400 €) redevient stratégique.",
    base: "Loi 2024-1039 ; CGI art. 50-0" },
  { id: "tourisme_non_classe", nom: "Micro-BIC — meublé de tourisme non classé", mode: "Location meublée courte durée",
    seuil: "Recettes ≤ 15 000 €/an", meca: "Abattement de 30 %",
    forms: "2042-C-PRO", ps: "18,6 %",
    clair: "Le régime le plus pénalisé depuis la loi Le Meur. Si vous êtes ici, deux issues : faire classer le bien, ou passer au réel.",
    pour: "Location saisonnière occasionnelle et faible.",
    contre: "Plafond divisé par 5, abattement réduit à 30 %.",
    detail: "Régime fortement durci par la loi Le Meur : seuil ramené de 77 700 € à 15 000 € et abattement de 50 % à 30 %. Au-delà, réel BIC obligatoire. Numéro d'enregistrement national obligatoire à afficher sur les annonces (20/05/2026).",
    base: "Loi 2024-1039 ; CGI art. 50-0" },
  { id: "lmnp_reel", nom: "Réel simplifié LMNP", mode: "Location meublée",
    seuil: "Sur option, ou > seuils micro", meca: "Amortissement du bien + mobilier + charges",
    forms: "2031 + liasse 2033", ps: "18,6 %",
    clair: "Le levier le plus puissant du meublé : vous déduisez chaque année une part de la valeur du bien (l'amortissement), souvent jusqu'à annuler l'impôt pendant des années.",
    pour: "Meublé à crédit, forte rentabilité, détention longue.",
    contre: "Comptabilité commerciale + amortissements réintégrés dans la plus-value à la revente.",
    detail: "Le levier central du meublé : amortissement du bâti (par composants, ~2 à 3 %/an, terrain exclu), du mobilier (5-10 ans) et des gros travaux, en plus des charges et intérêts. L'amortissement ne peut pas créer de déficit (report illimité). Depuis le 15/02/2025 (LF 2025 art. 84), les amortissements déduits sont réintégrés dans la plus-value à la revente. Comptabilité commerciale — expert-comptable conseillé.",
    base: "CGI, art. 39 C, 155 IV" },
  { id: "lmp", nom: "LMP — Loueur Meublé Professionnel", mode: "Location meublée",
    seuil: "Recettes > 23 000 € ET > 50 % des revenus d'activité du foyer", meca: "BIC réel + amortissement",
    forms: "2031 + 2042-C-PRO", ps: "Cotisations SSI (≈ 30-45 %)",
    clair: "Vous ne le choisissez pas : vous y basculez automatiquement si le meublé devient votre revenu principal. Plus d'avantages, mais aussi des cotisations sociales.",
    pour: "Activité locative principale, déficits imputables sans limite.",
    contre: "Cotisations sociales des indépendants au lieu des prélèvements sociaux.",
    detail: "Bascule automatique dès que les deux seuils sont franchis. Déficits imputables sur le revenu global sans limite. Assujettissement aux cotisations sociales des indépendants (SSI) au lieu des prélèvements sociaux. Plus-values professionnelles, mais exonération possible (art. 151 septies) après 5 ans si recettes < 90 000 €.",
    base: "CGI, art. 155 IV ; CSS L.611-1" },
  { id: "jeanbrun", nom: "Statut du bailleur privé « Jeanbrun »", mode: "Location nue (neuf/collectif)",
    seuil: "Acquisitions du 21/02/2026 au 31/12/2028", meca: "Amortissement du nu (3 à 5,5 %)",
    forms: "2044-EB", ps: "17,2 %",
    clair: "La grande nouveauté 2026 : l'amortissement, réservé jusqu'ici au meublé, arrive enfin sur la location vide. Vous louez 9 ans à loyer plafonné, vous déduisez chaque année une part du prix du bien.",
    pour: "Achat neuf en collectif, TMI ≥ 30 %, détention longue.",
    contre: "Engagement 9 ans, loyers et ressources plafonnés, maisons individuelles exclues.",
    detail: "Nouveauté phare de la LF 2026 (art. 47) : l'amortissement, jusqu'ici réservé au meublé, s'applique enfin à la location nue. Base amortissable 80 % du prix (bâti, hors terrain), taux 3 à 5,5 %/an, plafond de déduction 8 000 € (intermédiaire) / 10 000 € (social) / 12 000 € (très social) par foyer. Logement collectif, résidence principale, engagement 9 ans, loyers et ressources plafonnés, location à un proche interdite. Amortissements réintégrés à la plus-value. Compatible SCI à l'IR. Non cumulable avec Pinel/Denormandie/Malraux.",
    base: "Loi 2026-103 du 19/02/2026, art. 47 ; CGI art. 31 I-1°-i et j" },
  { id: "pinel", nom: "Pinel (dispositif clos)", mode: "Location nue (engagements en cours)",
    seuil: "Fermé aux investissements depuis le 31/12/2024", meca: "Réduction d'impôt (engagements antérieurs)",
    forms: "2044-EB + 2042-RICI", ps: "17,2 %",
    clair: "On ne peut plus y entrer. Si vous avez un Pinel en cours, il continue jusqu'à son terme — c'est le Jeanbrun qui prend la relève.",
    pour: "Engagements signés avant 2025 uniquement.",
    contre: "Fermé aux nouveaux investissements.",
    detail: "Plus aucun investissement Pinel possible depuis 2025. Les engagements en cours (6, 9 ou 12 ans) continuent de produire leur réduction d'impôt jusqu'à leur terme, sous respect des plafonds de loyers et de ressources par zone. Le dispositif « Jeanbrun » en est le successeur.",
    base: "CGI, art. 199 novovicies (clos)" },
];

// --- Base documentaire : régimes en société --------------------------------
const REGIMES_SOC = [
  { id: "sci_ir", nom: "SCI à l'impôt sur le revenu", meca: "Translucide — revenus fonciers au prorata des parts",
    clair: "La SCI ne paie pas d'impôt : chaque associé déclare sa part et l'impose chez lui. L'outil de référence pour acheter à plusieurs et transmettre.",
    detail: "Chaque associé déclare sa quote-part de résultat foncier et l'impose à son propre barème (IR + PS 17,2 %). Location nue par principe (tolérance meublé < 10 % des recettes, au-delà bascule automatique à l'IS). Outil de transmission (démembrement des parts). Déficit foncier remonté aux associés.",
    base: "CGI, art. 8 ; déclaration 2072" },
  { id: "sci_is", nom: "SCI à l'impôt sur les sociétés", meca: "Amortissement du bien, IS 15 % / 25 %",
    clair: "Vous amortissez le bien et payez peu d'impôt pendant des années… mais la note arrive à la revente et à la sortie de l'argent. À réserver à la capitalisation, pas à la distribution.",
    detail: "Sur option (irrévocable) ou par bascule si meublé. Permet d'amortir l'immeuble et de déduire toutes les charges → résultat imposable souvent proche de zéro pendant des années. Mais : plus-value professionnelle sans abattement pour durée de détention (l'amortissement creuse la PV), et dividendes taxés à la flat tax à la sortie. Adapté à la capitalisation, pas à la distribution.",
    base: "CGI, art. 206 & 219" },
  { id: "sarl_famille", nom: "SARL de famille (option sociétés de personnes)",
    meca: "Transparence IR d'une société commerciale — meublé possible",
    clair: "Le montage qui permet de faire du meublé à plusieurs, en famille, sans basculer à l'IS. Le meilleur des deux mondes, réservé aux liens familiaux.",
    detail: "Société commerciale entre membres d'une même famille ayant opté pour le régime des sociétés de personnes : combine la transparence fiscale (imposition à l'IR chez les associés) et la possibilité d'exercer la location meublée (BIC, amortissement) sans bascule à l'IS. Montage prisé pour du LMNP à plusieurs.",
    base: "CGI, art. 239 bis AA" },
  { id: "sas_sarl_is", nom: "SAS / SARL classique à l'IS", meca: "IS + double imposition à la distribution",
    clair: "Rarement pertinent pour détenir de l'immobilier seul : on paie l'IS, puis la flat tax pour sortir l'argent.",
    detail: "Détention immobilière pure rare via ces formes ; plutôt utilisées pour loger une activité. Fiscalité identique à la SCI à l'IS (amortissement, IS, PV pro), mais responsabilité limitée et gouvernance de société commerciale. Coût de sortie élevé (IS + flat tax sur dividendes).",
    base: "CGI, art. 206" },
  { id: "snc", nom: "SNC immobilière", meca: "Société de personnes (IR par défaut, option IS possible)",
    clair: "Même transparence que la SCI, mais les associés répondent des dettes sur leur patrimoine personnel. Usage très rare.",
    detail: "Transparence fiscale comme la SCI à l'IR, mais responsabilité indéfinie et solidaire des associés sur les dettes sociales — usage confidentiel en détention patrimoniale, réservé à des configurations particulières.",
    base: "C. commerce, art. L.221-1 ; CGI art. 8" },
  { id: "murs_exploitation", nom: "Société d'exploitation propriétaire de ses murs",
    meca: "BIC / IS de l'entreprise — pas un régime locatif",
    clair: "Quand votre entreprise possède ses propres locaux, il n'y a pas de « régime locatif ». L'alternative classique : sortir les murs dans une SCI qui les loue à l'entreprise — le loyer devient déductible et le patrimoine est protégé du risque d'exploitation.",
    detail: "Lorsqu'une société d'exploitation (ex. un centre automobile propriétaire de ses locaux) inscrit ses murs à son actif, il n'y a pas de « régime locatif » : l'immeuble suit la fiscalité BIC/IS de l'entreprise. L'alternative patrimoniale classique est la dissociation murs/fonds : une SCI détient les murs et les loue à la société d'exploitation via un bail commercial — les loyers sont déductibles côté exploitation et le patrimoine immobilier est isolé du risque d'exploitation.",
    base: "Montage murs/fonds — SCI + bail commercial" },
];

// --- Régimes simulables (moteur de calcul annuel) --------------------------
const SIM_REGIMES = {
  micro_foncier: {
    nom: "Micro-foncier", groupe: "nu", plafond: 15000,
    base: (i) => i.loyers * 0.70, note: "Abattement 30 %",
  },
  reel_foncier: {
    nom: "Réel foncier", groupe: "nu", plafond: null,
    base: (i) => i.loyers - i.charges - i.interets - i.travaux, note: "Charges + intérêts + travaux",
  },
  jeanbrun: {
    nom: "Bailleur privé « Jeanbrun »", groupe: "nu", plafond: null,
    base: (i) => i.loyers - i.charges - i.interets - Math.min(i.amortJeanbrun, 8000),
    note: "Amortissement du nu (plafond 8 000 €)",
  },
  lmnp_micro: {
    nom: "Micro-BIC LMNP", groupe: "meuble", plafond: 77700,
    base: (i) => i.loyers * 0.50, note: "Abattement 50 %",
  },
  lmnp_reel: {
    nom: "Réel LMNP (amortissement)", groupe: "meuble", plafond: null,
    base: (i) => i.loyers - i.charges - i.interets - i.amortMeuble,
    note: "Charges + intérêts + amortissement",
  },
};

// ===========================================================================
// COMPOSANT — Guide « quel statut pour ma situation ? »
// ===========================================================================
function GuideChoix() {
  const [rep, setRep] = useState({ type: null, credit: null, duree: null });
  const q = [
    { k: "type", label: "Comment louez-vous (ou comptez-vous louer) ?",
      opts: [["nu", "Vide (non meublé)"], ["meuble", "Meublé"], ["saison", "Saisonnier / courte durée"]] },
    { k: "credit", label: "Le bien est-il financé à crédit, ou avez-vous des charges importantes ?",
      opts: [["oui", "Oui, crédit et/ou travaux"], ["non", "Non, peu de charges"]] },
    { k: "duree", label: "Votre horizon de détention ?",
      opts: [["longue", "Long terme (10 ans +)"], ["courte", "Revente envisagée à moyen terme"]] },
  ];
  const complet = rep.type && rep.credit && rep.duree;

  let reco = null;
  if (complet) {
    if (rep.type === "saison") {
      reco = rep.credit === "oui"
        ? { titre: "Réel BIC (meublé de tourisme)", pourquoi: "Avec un crédit et des charges, l'amortissement du réel BIC efface l'essentiel de votre résultat imposable. Le micro serait pénalisant.", alt: "Pensez au classement Atout France : il conserve un micro-BIC à 50 % si vous préférez la simplicité." }
        : { titre: "Micro-BIC après classement du bien", pourquoi: "Sans crédit, la simplicité prime. Faire classer le meublé (200-400 €) rétablit le plafond à 77 700 € et l'abattement à 50 %, contre 15 000 € / 30 % sans classement.", alt: "Le réel reste plus avantageux dès que vos charges dépassent la moitié des loyers." };
    } else if (rep.type === "meuble") {
      reco = rep.credit === "oui"
        ? { titre: "LMNP au réel", pourquoi: "L'amortissement du bien et du mobilier, cumulé aux intérêts d'emprunt, annule souvent l'imposition pendant plusieurs années.", alt: rep.duree === "courte" ? "Attention : depuis 2025, les amortissements déduits sont réintégrés dans la plus-value à la revente — l'avantage se réduit sur un horizon court." : "Sur une détention longue, c'est le régime le plus performant du meublé." }
        : { titre: "LMNP au micro-BIC", pourquoi: "Sans crédit ni charges lourdes, l'abattement forfaitaire de 50 % est plus simple et souvent suffisant.", alt: "Refaites le calcul dès que vous engagez des travaux ou un emprunt." };
    } else {
      reco = rep.credit === "oui"
        ? { titre: "Réel foncier", pourquoi: "Vous déduisez intérêts, taxe foncière et travaux. Si les charges dépassent les loyers, le déficit foncier réduit votre impôt global jusqu'à 10 700 €/an.", alt: "Si vous achetez du neuf en collectif, comparez avec le statut « Jeanbrun » qui ajoute l'amortissement." }
        : { titre: "Micro-foncier", pourquoi: "Sous 15 000 € de loyers et avec peu de charges, l'abattement de 30 % sans aucune comptabilité est le choix rationnel.", alt: "Basculez au réel dès que vos charges réelles dépassent 30 % des loyers." };
    }
  }

  const opt = (actif) => ({
    padding: "9px 14px", borderRadius: 999, cursor: "pointer", fontSize: 13, fontWeight: 600,
    border: actif ? `1.5px solid ${MINT}` : "1px solid #E4E9ED",
    background: actif ? MINT : "white", color: actif ? NAVY : "#67717E",
  });

  return (
    <div style={{ background: "linear-gradient(135deg, #0F2540, #16375c)", borderRadius: 16, padding: 22, marginBottom: 20 }}>
      <div style={{ display: "flex", gap: 11, alignItems: "flex-start", marginBottom: 16 }}>
        <div style={{ width: 34, height: 34, borderRadius: 10, background: "rgba(255,255,255,0.12)", flexShrink: 0,
          display: "flex", alignItems: "center", justifyContent: "center" }}>
          <HelpCircle size={18} color={MINT} /></div>
        <div>
          <h3 style={{ fontSize: 15.5, fontWeight: 700, color: "white", margin: 0 }}>Quel statut pour ma situation ?</h3>
          <p style={{ fontSize: 12.5, color: "rgba(255,255,255,0.6)", margin: "3px 0 0" }}>
            Trois questions, une orientation claire. Vous pourrez ensuite chiffrer précisément dans le simulateur.</p>
        </div>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        {q.map(item => (
          <div key={item.k}>
            <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.75)", fontWeight: 600, marginBottom: 8 }}>{item.label}</div>
            <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
              {item.opts.map(([v, lab]) => (
                <button key={v} onClick={() => setRep({ ...rep, [item.k]: v })} style={opt(rep[item.k] === v)}>{lab}</button>
              ))}
            </div>
          </div>
        ))}
      </div>

      {complet && reco && (
        <div style={{ marginTop: 18, background: "rgba(255,255,255,0.08)", border: "1px solid rgba(74,222,128,0.35)",
          borderRadius: 13, padding: "16px 18px" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 6 }}>
            <Sparkles size={17} color={MINT} />
            <span style={{ fontSize: 12, fontWeight: 700, color: MINT, letterSpacing: 0.3 }}>PISTE PRIVILÉGIÉE</span>
          </div>
          <div style={{ fontSize: 16.5, fontWeight: 700, color: "white", marginBottom: 6 }}>{reco.titre}</div>
          <div style={{ fontSize: 13, color: "rgba(255,255,255,0.82)", lineHeight: 1.55 }}>{reco.pourquoi}</div>
          <div style={{ fontSize: 12.5, color: "rgba(255,255,255,0.6)", lineHeight: 1.5, marginTop: 8,
            paddingTop: 8, borderTop: "1px solid rgba(255,255,255,0.12)" }}>
            <strong style={{ color: "rgba(255,255,255,0.8)" }}>À nuancer : </strong>{reco.alt}</div>
        </div>
      )}
      {!complet && (
        <div style={{ marginTop: 16, fontSize: 12, color: "rgba(255,255,255,0.45)", fontStyle: "italic" }}>
          Répondez aux trois questions pour afficher une orientation.</div>
      )}
    </div>
  );
}

// ===========================================================================
// COMPOSANT — Explorateur des régimes et statuts
// ===========================================================================
function RegimeExplorer() {
  const [onglet, setOnglet] = useState("pp");
  const [ouvert, setOuvert] = useState(null);
  const [filtre, setFiltre] = useState("tous");

  const sousOnglets = [
    { id: "pp", label: "En nom propre", icon: User, n: REGIMES_PP.length },
    { id: "soc", label: "En société", icon: Building2, n: REGIMES_SOC.length },
    { id: "baux", label: "Baux & statuts", icon: FileSignature, n: BAUX.length },
  ];
  const tabBtn = (active) => ({
    padding: "9px 14px", borderRadius: 10, cursor: "pointer", whiteSpace: "nowrap",
    border: active ? `1.5px solid ${MINT}` : "1px solid #EDF1F4", background: active ? "#F2FBF6" : "white",
    color: active ? MINT_DARK : "#67717E", fontSize: 13, fontWeight: 600,
    display: "inline-flex", alignItems: "center", gap: 7,
  });
  const chip = (active) => ({
    padding: "5px 12px", borderRadius: 999, cursor: "pointer", fontSize: 12, fontWeight: 600,
    border: active ? `1.5px solid ${MINT}` : "1px solid #E4E9ED",
    background: active ? "#F2FBF6" : "white", color: active ? MINT_DARK : "#8A94A0",
  });

  const listePP = filtre === "tous" ? REGIMES_PP
    : REGIMES_PP.filter(r => filtre === "nu" ? r.mode.includes("nue") : r.mode.includes("meublée"));

  const Ligne = ({ k, v }) => (
    <div style={{ display: "flex", gap: 10, padding: "7px 0", borderTop: "1px solid #F4F6F8" }}>
      <span style={{ fontSize: 11.5, color: "#9AA5B1", fontWeight: 600, width: 118, flexShrink: 0 }}>{k}</span>
      <span style={{ fontSize: 12.5, color: NAVY, lineHeight: 1.5 }}>{v}</span>
    </div>
  );

  const Carte = ({ id, titre, meta, tag, badge, clair, pour, contre, children }) => {
    const open = ouvert === id;
    return (
      <div style={{ border: open ? `1.5px solid ${MINT}` : "1px solid #EDF1F4", borderRadius: 13,
        overflow: "hidden", background: "white", transition: "border-color 0.15s" }}>
        <button onClick={() => setOuvert(open ? null : id)} style={{
          width: "100%", display: "flex", alignItems: "center", gap: 12, padding: "14px 16px",
          background: open ? "#F7FBF9" : "white", border: "none", cursor: "pointer", textAlign: "left" }}>
          <div style={{ flex: 1, minWidth: 0 }}>
            <div style={{ display: "flex", alignItems: "center", gap: 8, flexWrap: "wrap" }}>
              <span style={{ fontSize: 14.5, fontWeight: 700, color: NAVY }}>{titre}</span>
              {badge && <span style={{ fontSize: 10.5, fontWeight: 700, color: badge.c, background: badge.bg,
                borderRadius: 999, padding: "2px 8px" }}>{badge.t}</span>}
            </div>
            {meta && <div style={{ fontSize: 12, color: "#9AA5B1", marginTop: 2 }}>{meta}</div>}
            {clair && !open && <div style={{ fontSize: 12.5, color: "#67717E", marginTop: 6, lineHeight: 1.45 }}>{clair}</div>}
          </div>
          {tag && <span style={{ fontSize: 11, color: "#67717E", background: BG, borderRadius: 999,
            padding: "4px 10px", whiteSpace: "nowrap", flexShrink: 0 }}>{tag}</span>}
          <ChevronRight size={17} color="#9AA5B1" style={{ flexShrink: 0,
            transform: open ? "rotate(90deg)" : "none", transition: "transform 0.15s" }} />
        </button>
        {open && (
          <div style={{ padding: "0 16px 16px" }}>
            {clair && <div style={{ marginBottom: 12 }}><EnClair>{clair}</EnClair></div>}
            {(pour || contre) && (
              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 10, marginBottom: 12 }}>
                {pour && <div style={{ background: "#F2FBF6", borderRadius: 10, padding: "10px 13px" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: MINT_DARK, marginBottom: 3,
                    display: "flex", alignItems: "center", gap: 5 }}><CheckCircle2 size={13} /> ADAPTÉ SI</div>
                  <div style={{ fontSize: 12.5, color: "#3B6B4E", lineHeight: 1.45 }}>{pour}</div></div>}
                {contre && <div style={{ background: "#FFF8EC", borderRadius: 10, padding: "10px 13px" }}>
                  <div style={{ fontSize: 11, fontWeight: 700, color: "#C77A0A", marginBottom: 3,
                    display: "flex", alignItems: "center", gap: 5 }}><AlertTriangle size={13} /> POINT DE VIGILANCE</div>
                  <div style={{ fontSize: 12.5, color: "#8a5c14", lineHeight: 1.45 }}>{contre}</div></div>}
              </div>
            )}
            {children}
          </div>
        )}
      </div>
    );
  };

  return (
    <div>
      <div style={{ display: "flex", gap: 8, marginBottom: 14, overflowX: "auto", paddingBottom: 2 }}>
        {sousOnglets.map(o => { const Icon = o.icon;
          return <button key={o.id} onClick={() => { setOnglet(o.id); setOuvert(null); }} style={tabBtn(onglet === o.id)}>
            <Icon size={15} /> {o.label}
            <span style={{ fontSize: 11, color: "#9AA5B1", fontWeight: 600 }}>{o.n}</span>
          </button>; })}
      </div>

      {onglet === "pp" && (
        <div>
          <div style={{ display: "flex", gap: 7, marginBottom: 14, flexWrap: "wrap", alignItems: "center" }}>
            <span style={{ fontSize: 12, color: "#9AA5B1", marginRight: 2 }}>Filtrer :</span>
            {[["tous", "Tous"], ["nu", "Location nue"], ["meuble", "Location meublée"]].map(([v, l]) => (
              <button key={v} onClick={() => setFiltre(v)} style={chip(filtre === v)}>{l}</button>
            ))}
          </div>
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {listePP.map(r => (
              <Carte key={r.id} id={r.id} titre={r.nom} meta={r.mode} tag={r.seuil} clair={r.clair}
                pour={r.pour} contre={r.contre}
                badge={r.id === "jeanbrun" ? { t: "Nouveau 2026", c: MINT_DARK, bg: "#E7F8EE" }
                  : r.id === "pinel" ? { t: "Clos", c: "#9E4444", bg: "#FCEDED" } : null}>
                <Ligne k="Mécanisme" v={r.meca} />
                <Ligne k="Prélèv. sociaux" v={r.ps} />
                <Ligne k="Formulaires" v={r.forms} />
                <Ligne k="En détail" v={r.detail} />
                <Ligne k="Base légale" v={r.base} />
              </Carte>
            ))}
          </div>
        </div>
      )}

      {onglet === "soc" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <EnClair ton="bleu">
            Le vrai curseur en société : <strong>IR</strong> (transparence, pas d'amortissement, mais plus-value
            des particuliers avec abattements) contre <strong>IS</strong> (amortissement puissant, mais plus-value
            professionnelle et imposition à la sortie).
          </EnClair>
          {REGIMES_SOC.map(r => (
            <Carte key={r.id} id={r.id} titre={r.nom} meta={r.meca} clair={r.clair}>
              <Ligne k="En détail" v={r.detail} />
              <Ligne k="Base légale" v={r.base} />
            </Carte>
          ))}
        </div>
      )}

      {onglet === "baux" && (
        <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
          <EnClair ton="bleu">
            Le bail détermine le cadre juridique — et commande le régime fiscal : vide → revenus fonciers,
            meublé → BIC, commercial → fonciers ou BIC selon le bailleur.
          </EnClair>
          {BAUX.map((b, i) => (
            <Carte key={i} id={"bail" + i} titre={b.nom} meta={b.cat} tag={b.duree} clair={b.clair}>
              <Ligne k="En détail" v={b.detail} />
              <Ligne k="Base légale" v={b.base} />
            </Carte>
          ))}
        </div>
      )}
    </div>
  );
}

// ===========================================================================
// COMPOSANT — Simulateur fiscal annuel
// ===========================================================================
function SimulateurFiscal({ interetsCredits }) {
  const [loyers, setLoyers] = useState(14400);
  const [charges, setCharges] = useState(2600);
  const [interets, setInterets] = useState(interetsCredits || 3200);
  const [travaux, setTravaux] = useState(0);
  const [valeurBien, setValeurBien] = useState(220000);
  const [tmi, setTmi] = useState(0.30);

  const inputStyle = { width: "100%", border: "1px solid #EAEEF1", borderRadius: 10, padding: "10px 13px",
    fontSize: 14, color: NAVY, outline: "none", boxSizing: "border-box" };
  const labelStyle = { fontSize: 12, fontWeight: 600, color: "#67717E", display: "block", marginBottom: 6 };

  const amortMeuble = Math.round(valeurBien * 0.85 * 0.025 + (valeurBien * 0.05) / 7);
  const amortJeanbrun = Math.round(valeurBien * 0.80 * 0.04);
  const inputs = { loyers, charges, interets, travaux, amortMeuble, amortJeanbrun };

  const resultats = Object.entries(SIM_REGIMES).map(([id, r]) => {
    const base = Math.round(r.base(inputs));
    const deficit = base < 0;
    const baseImposable = Math.max(0, base);
    const depasse = r.plafond && loyers > r.plafond;
    const psRate = r.groupe === "nu" ? PS_NU : PS_MEUBLE;
    const ir = Math.round(baseImposable * tmi);
    const ps = Math.round(baseImposable * psRate);
    const csgDeduc = (id === "reel_foncier" || id === "lmnp_reel" || id === "jeanbrun")
      ? Math.round(baseImposable * CSG_DEDUCTIBLE * tmi) : 0;
    const economieDeficit = deficit ? Math.round(Math.min(-base, DEFICIT_FONCIER_PLAFOND) * tmi) : 0;
    return { id, ...r, base, baseImposable, deficit, depasse, ir, ps, psRate, csgDeduc,
      total: ir + ps, economieDeficit };
  });

  const eligibles = resultats.filter(r => !r.depasse);
  const meilleur = eligibles.reduce((a, b) =>
    (b.total - b.economieDeficit) < (a.total - a.economieDeficit) ? b : a, eligibles[0]);
  const pire = eligibles.reduce((a, b) =>
    (b.total - b.economieDeficit) > (a.total - a.economieDeficit) ? b : a, eligibles[0]);
  const ecart = pire && meilleur ? (pire.total - pire.economieDeficit) - (meilleur.total - meilleur.economieDeficit) : 0;

  const baseIS = Math.max(0, loyers - charges - interets - amortMeuble);
  const impotIS = Math.round(calcIS(baseIS));

  return (
    <div>
      {/* Bandeau résultat en tête — la réponse avant les détails */}
      {meilleur && (
        <div style={{ background: `linear-gradient(135deg, ${MINT_DARK}, #17864a)`, borderRadius: 14,
          padding: "18px 20px", marginBottom: 18 }}>
          <div style={{ display: "flex", gap: 13, alignItems: "flex-start", flexWrap: "wrap" }}>
            <Sparkles size={22} color="white" style={{ flexShrink: 0, marginTop: 1 }} />
            <div style={{ flex: 1, minWidth: 220 }}>
              <div style={{ fontSize: 12, color: "rgba(255,255,255,0.7)", fontWeight: 700, letterSpacing: 0.3 }}>
                RÉGIME LE PLUS AVANTAGEUX</div>
              <div style={{ fontSize: 18, fontWeight: 700, color: "white", marginTop: 3 }}>{meilleur.nom}</div>
              <div style={{ fontSize: 13, color: "rgba(255,255,255,0.85)", marginTop: 4, lineHeight: 1.5 }}>
                {ecart > 0
                  ? <>Soit <strong>{eur(ecart)} d'économie par an</strong> par rapport au régime le moins favorable de votre situation.</>
                  : "Sur ces hypothèses, les régimes éligibles aboutissent à une imposition proche."}
              </div>
            </div>
            <div style={{ background: "rgba(255,255,255,0.14)", borderRadius: 11, padding: "12px 16px", minWidth: 130 }}>
              <div style={{ fontSize: 11.5, color: "rgba(255,255,255,0.7)" }}>Imposition estimée</div>
              <div style={{ fontSize: 22, fontWeight: 700, color: "white" }}>
                {meilleur.deficit ? "0 €" : eur(meilleur.total)}</div>
              <div style={{ fontSize: 11, color: "rgba(255,255,255,0.6)" }}>par an</div>
            </div>
          </div>
        </div>
      )}

      {/* Saisies */}
      <div style={{ background: BG, borderRadius: 13, padding: 16, marginBottom: 16 }}>
        <div style={{ fontSize: 12.5, fontWeight: 700, color: NAVY, marginBottom: 12 }}>Votre situation</div>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(148px, 1fr))", gap: 13 }}>
          {[["Loyers annuels", loyers, setLoyers, "Ce que vous encaissez"],
            ["Charges déductibles", charges, setCharges, "Taxe foncière, gestion…"],
            ["Intérêts d'emprunt", interets, setInterets, "Part intérêts de vos crédits"],
            ["Travaux déductibles", travaux, setTravaux, "Entretien, réparation"],
            ["Valeur du bien", valeurBien, setValeurBien, "Sert au calcul d'amortissement"]].map(([lab, val, set, aide]) => (
            <div key={lab}>
              <label style={labelStyle}>{lab}</label>
              <div style={{ position: "relative" }}>
                <input type="number" value={val} onChange={e => set(Math.max(0, +e.target.value || 0))} style={inputStyle} />
                <span style={{ position: "absolute", right: 12, top: 11, fontSize: 13, color: "#9AA5B1" }}>€</span>
              </div>
              <div style={{ fontSize: 10.5, color: "#9AA5B1", marginTop: 3 }}>{aide}</div>
            </div>
          ))}
          <div>
            <label style={labelStyle}>Tranche marginale (TMI)</label>
            <select value={tmi} onChange={e => setTmi(+e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
              <option value={0}>0 %</option><option value={0.11}>11 %</option><option value={0.30}>30 %</option>
              <option value={0.41}>41 %</option><option value={0.45}>45 %</option>
            </select>
            <div style={{ fontSize: 10.5, color: "#9AA5B1", marginTop: 3 }}>Sur votre avis d'imposition</div>
          </div>
        </div>
      </div>

      <div style={{ marginBottom: 16 }}>
        <EnClair>
          Les prélèvements sociaux ne sont pas les mêmes partout : <strong>17,2 % en location nue</strong> (taux
          maintenu par la LFSS 2026) contre <strong>18,6 % en meublé</strong>. Amortissements estimés
          automatiquement : ≈ {eur(amortMeuble)}/an en LMNP réel, ≈ {eur(amortJeanbrun)}/an en Jeanbrun
          (plafonné à 8 000 €).
        </EnClair>
      </div>

      {/* Comparatif */}
      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 660 }}>
          <thead>
            <tr style={{ color: "#9AA5B1", fontSize: 11.5, textAlign: "left" }}>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Régime</th>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Mode</th>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Base imposable</th>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Impôt (TMI)</th>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Prélèv. sociaux</th>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Total annuel</th>
            </tr>
          </thead>
          <tbody>
            {resultats.map(r => {
              const best = meilleur && r.id === meilleur.id;
              return (
                <tr key={r.id} style={{ borderTop: "1px solid #F1F4F6",
                  background: r.depasse ? "#FCF3F3" : best ? "#F2FBF6" : "white", opacity: r.depasse ? 0.72 : 1 }}>
                  <td style={{ padding: "12px 10px", fontWeight: 600, color: NAVY }}>
                    {r.nom} {best && <span style={{ fontSize: 10.5, fontWeight: 700, color: MINT_DARK,
                      background: "#E7F8EE", borderRadius: 999, padding: "1px 7px", marginLeft: 4 }}>optimal</span>}
                    <div style={{ fontSize: 10.5, color: "#9AA5B1", fontWeight: 400 }}>{r.note}</div>
                  </td>
                  <td style={{ padding: "12px 10px" }}>
                    <span style={{ fontSize: 11, color: r.groupe === "nu" ? "#2563C9" : "#7A5AF8",
                      background: r.groupe === "nu" ? "#EAF1FB" : "#EEEAFB", borderRadius: 999, padding: "2px 8px" }}>
                      {r.groupe === "nu" ? "Nu" : "Meublé"}</span>
                  </td>
                  <td style={{ padding: "12px 10px", color: NAVY }}>
                    {r.depasse ? <span style={{ color: "#C0392B", fontSize: 12 }}>Seuil dépassé</span>
                      : r.deficit ? <span style={{ color: MINT_DARK }}>Déficit {eur(-r.base)}</span>
                      : eur(r.baseImposable)}
                  </td>
                  <td style={{ padding: "12px 10px", color: NAVY }}>{r.depasse ? "—" : eur(r.ir)}</td>
                  <td style={{ padding: "12px 10px", color: NAVY }}>
                    {r.depasse ? "—" : <>{eur(r.ps)}<span style={{ fontSize: 10.5, color: "#9AA5B1" }}> ({pct(r.psRate)})</span></>}
                  </td>
                  <td style={{ padding: "12px 10px", fontWeight: 700, color: r.depasse ? "#C0392B" : NAVY }}>
                    {r.depasse ? "réel obligatoire"
                      : r.deficit ? <span style={{ color: MINT_DARK }}>0 € <span style={{ fontSize: 10.5, fontWeight: 400 }}>(+{eur(r.economieDeficit)})</span></span>
                      : eur(r.total)}
                  </td>
                </tr>
              );
            })}
            <tr style={{ borderTop: "2px solid #EDF1F4", background: "#FAFBFC" }}>
              <td style={{ padding: "12px 10px", fontWeight: 600, color: NAVY }}>
                SCI à l'IS<div style={{ fontSize: 10.5, color: "#9AA5B1", fontWeight: 400 }}>Amortissement + IS 15/25 %</div></td>
              <td style={{ padding: "12px 10px" }}><span style={{ fontSize: 11, color: "#67717E",
                background: BG, borderRadius: 999, padding: "2px 8px" }}>Société</span></td>
              <td style={{ padding: "12px 10px", color: NAVY }}>{eur(baseIS)}</td>
              <td style={{ padding: "12px 10px", color: "#9AA5B1" }} colSpan={2}>IS uniquement</td>
              <td style={{ padding: "12px 10px", fontWeight: 700, color: NAVY }}>{eur(impotIS)}
                <span style={{ fontSize: 10.5, color: "#9AA5B1", fontWeight: 400 }}> + flat tax à la sortie</span></td>
            </tr>
          </tbody>
        </table>
      </div>

      <p style={{ fontSize: 11, color: "#9AA5B1", marginTop: 14, lineHeight: 1.55 }}>
        Calcul indicatif : impôt au taux marginal, hors décote, quotient familial, CEHR et plafonnement des niches.
        Le déficit foncier est imputable sur le revenu global dans la limite de 10 700 €/an (hors intérêts). En LMNP réel,
        l'amortissement ne peut pas créer de déficit et se reporte sans limite.
      </p>
    </div>
  );
}

// ===========================================================================
// COMPOSANT — Assistant déclaration
// ===========================================================================
function AssistantDeclaration() {
  const [regime, setRegime] = useState("lmnp_reel");
  const [loyers, setLoyers] = useState(14400);
  const [charges, setCharges] = useState(2600);
  const [interets, setInterets] = useState(3200);
  const [amort, setAmort] = useState(6800);
  const [tmi, setTmi] = useState(0.30);

  const inputStyle = { width: "100%", border: "1px solid #EAEEF1", borderRadius: 10, padding: "10px 13px",
    fontSize: 14, color: NAVY, outline: "none", boxSizing: "border-box" };
  const labelStyle = { fontSize: 12, fontWeight: 600, color: "#67717E", display: "block", marginBottom: 6 };

  const config = {
    micro_foncier: { nom: "Micro-foncier (nu)", groupe: "nu", abattement: 0.30, seuil: 15000, tva: false, amortDeduc: false,
      forms: [{ code: "2042 — case 4BE", detail: "Report du montant brut des loyers ; l'administration applique l'abattement de 30 % automatiquement." }],
      note: "Aucune charge réelle : l'abattement forfaitaire de 30 % couvre tout." },
    reel_foncier: { nom: "Réel foncier (nu)", groupe: "nu", charges: true, seuil: null, tva: false, amortDeduc: false,
      forms: [{ code: "2044", detail: "Détail des revenus fonciers : loyers encaissés, charges déductibles, intérêts d'emprunt, travaux. Report du résultat sur la 2042." },
              { code: "2042 — 4BA/4BB", detail: "Report du revenu foncier net (ou du déficit imputable dans la limite de 10 700 €)." }],
      note: "Déficit foncier imputable sur le revenu global (hors intérêts) jusqu'à 10 700 €/an ; excédent reportable 10 ans." },
    lmnp_micro: { nom: "Micro-BIC LMNP", groupe: "meuble", abattement: 0.50, seuil: 77700, tva: false, amortDeduc: false,
      forms: [{ code: "2042-C-PRO — 5ND", detail: "Recettes brutes de location meublée non professionnelle ; abattement de 50 % appliqué automatiquement." }],
      note: "Abattement minimum 305 €. Pas de réintégration d'amortissement dans la plus-value en micro-BIC." },
    lmnp_reel: { nom: "Réel LMNP (meublé)", groupe: "meuble", charges: true, amortDeduc: true, seuil: null, tva: "option",
      forms: [{ code: "2031 + liasse 2033", detail: "Liasse BIC : bilan simplifié, compte de résultat, tableau des amortissements. Télétransmission (EDI) début mai." },
              { code: "2042-C-PRO — 5NA/5NG", detail: "Report du résultat BIC non professionnel." }],
      note: "Comptabilité commerciale requise (expert-comptable conseillé). Amortissements réintégrés dans la plus-value à la revente (depuis le 15/02/2025)." },
    jeanbrun: { nom: "Bailleur privé « Jeanbrun » (nu)", groupe: "nu", charges: true, amortDeduc: true, seuil: null, tva: false,
      forms: [{ code: "2044-EB", detail: "Engagement de location et suivi de l'amortissement du dispositif bailleur privé." },
              { code: "2044 + 2042", detail: "Revenus fonciers diminués de l'amortissement (plafonné 8 000/10 000/12 000 €) et des charges réelles." }],
      note: "Engagement 9 ans, loyers et ressources plafonnés. Amortissements réintégrés à la plus-value. Non cumulable avec Pinel/Denormandie/Malraux." },
  };
  const c = config[regime];
  const abatt = c.abattement ? Math.round(loyers * c.abattement) : 0;
  const brut = c.abattement ? loyers - abatt : loyers - charges - interets - (c.amortDeduc ? amort : 0);
  const base = Math.max(0, brut);
  const deficit = !c.abattement && brut < 0;
  const psRate = c.groupe === "nu" ? PS_NU : PS_MEUBLE;
  const ir = Math.round(base * tmi);
  const ps = Math.round(base * psRate);
  const csgDeduc = (c.charges && !c.abattement) ? Math.round(base * CSG_DEDUCTIBLE * tmi) : 0;
  const depasse = c.seuil && loyers > c.seuil;

  const rows = [];
  rows.push(["Recettes / loyers encaissés", eur(loyers), false]);
  if (c.abattement) rows.push([`Abattement forfaitaire (${pct(c.abattement)})`, "− " + eur(abatt), false]);
  else {
    rows.push(["Charges déductibles", "− " + eur(charges), false]);
    rows.push(["Intérêts d'emprunt", "− " + eur(interets), false]);
    if (c.amortDeduc) rows.push(["Amortissement", "− " + eur(amort), false]);
  }
  rows.push(["Base imposable", eur(base), true]);

  return (
    <div>
      {/* Saisies */}
      <div style={{ background: BG, borderRadius: 13, padding: 16, marginBottom: 16 }}>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(148px, 1fr))", gap: 13 }}>
          <div style={{ gridColumn: "1 / -1" }}>
            <label style={labelStyle}>Régime déclaratif</label>
            <select value={regime} onChange={e => setRegime(e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
              {Object.entries(config).map(([k, v]) => <option key={k} value={k}>{v.nom}</option>)}
            </select>
          </div>
          <div><label style={labelStyle}>Loyers annuels</label>
            <input type="number" value={loyers} onChange={e => setLoyers(Math.max(0, +e.target.value || 0))} style={inputStyle} /></div>
          {!c.abattement && <>
            <div><label style={labelStyle}>Charges</label>
              <input type="number" value={charges} onChange={e => setCharges(Math.max(0, +e.target.value || 0))} style={inputStyle} /></div>
            <div><label style={labelStyle}>Intérêts</label>
              <input type="number" value={interets} onChange={e => setInterets(Math.max(0, +e.target.value || 0))} style={inputStyle} /></div>
            {c.amortDeduc && <div><label style={labelStyle}>Amortissement</label>
              <input type="number" value={amort} onChange={e => setAmort(Math.max(0, +e.target.value || 0))} style={inputStyle} /></div>}
          </>}
          <div><label style={labelStyle}>TMI</label>
            <select value={tmi} onChange={e => setTmi(+e.target.value)} style={{ ...inputStyle, cursor: "pointer" }}>
              <option value={0}>0 %</option><option value={0.11}>11 %</option><option value={0.30}>30 %</option>
              <option value={0.41}>41 %</option><option value={0.45}>45 %</option></select></div>
        </div>
      </div>

      {depasse && (
        <div style={{ background: "#FCF3F3", border: "1px solid #E7B4B4", borderRadius: 10, padding: "11px 14px",
          marginBottom: 14, fontSize: 12.5, color: "#9E4444", display: "flex", gap: 8 }}>
          <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>Recettes supérieures au seuil de {eur(c.seuil)} : le régime réel devient obligatoire. Basculez sur le régime réel correspondant.</span>
        </div>
      )}

      {/* Décomposition */}
      <div style={{ display: "grid", gridTemplateColumns: "1.1fr 1fr", gap: 16, marginBottom: 16 }} className="imf-dash-grid">
        <div style={{ background: "white", border: "1px solid #EDF1F4", borderRadius: 13, padding: 16 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: NAVY, marginBottom: 10 }}>Comment on arrive à la base</div>
          {rows.map(([k, v, fort], i) => (
            <div key={i} style={{ display: "flex", justifyContent: "space-between", padding: "8px 0",
              borderTop: i === 0 ? "none" : "1px solid #F1F4F6",
              fontWeight: fort ? 700 : 400, fontSize: 13.5, color: NAVY }}>
              <span>{k}</span><span>{v}</span>
            </div>
          ))}
          {deficit && <div style={{ fontSize: 12, color: MINT_DARK, marginTop: 8, background: "#F2FBF6",
            borderRadius: 8, padding: "8px 11px" }}>
            Résultat négatif → déficit {c.groupe === "nu" ? "foncier imputable sur votre revenu global (≤ 10 700 €)" : "reportable sur vos futurs revenus meublés"}.</div>}
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 11 }}>
          <Kpi label="Impôt sur le revenu (TMI)" valeur={eur(ir)} />
          <Kpi label={`Prélèvements sociaux (${pct(psRate)})`} valeur={eur(ps)} accent="#9E4444" />
          <Kpi label="Imposition totale estimée" valeur={eur(ir + ps)} sous="par an" dark />
        </div>
      </div>

      {/* Points d'expert */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(215px, 1fr))", gap: 12, marginBottom: 14 }}>
        <div style={{ background: "#F2FBF6", border: "1px solid #CDEFDD", borderRadius: 11, padding: 14 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: MINT_DARK, marginBottom: 4,
            display: "flex", alignItems: "center", gap: 6 }}><Percent size={14} /> CSG déductible</div>
          <div style={{ fontSize: 12, color: "#3B6B4E", lineHeight: 1.5 }}>
            {csgDeduc > 0
              ? `Au réel, 6,8 % de CSG sont déductibles de votre revenu global l'année suivante — soit ≈ ${eur(csgDeduc)} d'économie d'impôt à votre TMI. C'est un gain souvent oublié.`
              : "En micro, la CSG n'est pas déductible séparément : l'abattement forfaitaire est réputé couvrir l'ensemble des charges."}
          </div>
        </div>
        <div style={{ background: "#EEF3FC", border: "1px solid #CFDDF5", borderRadius: 11, padding: 14 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#2563C9", marginBottom: 4,
            display: "flex", alignItems: "center", gap: 6 }}><Receipt size={14} /> Réductions & crédits d'impôt</div>
          <div style={{ fontSize: 12, color: "#3A567F", lineHeight: 1.5 }}>
            À vérifier : Loc'Avantages (loyer conventionné), déficit foncier majoré à 21 400 € pour la rénovation
            énergétique, crédits d'impôt équipements, dispositifs en cours (Pinel, Denormandie, Malraux) via 2042-RICI.
          </div>
        </div>
        <div style={{ background: "#FBF4EC", border: "1px solid #F0D9BC", borderRadius: 11, padding: 14 }}>
          <div style={{ fontSize: 12.5, fontWeight: 700, color: "#C77A0A", marginBottom: 4,
            display: "flex", alignItems: "center", gap: 6 }}><Landmark size={14} /> TVA</div>
          <div style={{ fontSize: 12, color: "#8a5c14", lineHeight: 1.5 }}>
            {c.tva === "option"
              ? "Location meublée classique exonérée. TVA applicable uniquement en para-hôtellerie (3 services sur 4) ou résidence services — avec récupération de la TVA sur l'acquisition en contrepartie."
              : "Location nue et meublée d'habitation : exonérée de TVA (art. 261 D CGI). Le bail commercial peut être assujetti sur option."}
          </div>
        </div>
      </div>

      <div style={{ fontSize: 12, color: "#67717E", background: BG, borderRadius: 11, padding: "13px 16px", lineHeight: 1.55 }}>
        <strong style={{ color: NAVY, display: "flex", alignItems: "center", gap: 6, marginBottom: 6 }}>
          <FileText size={14} /> Formulaires à déposer</strong>
        <ul style={{ margin: 0, paddingLeft: 18 }}>
          {c.forms.map((f, i) => <li key={i} style={{ marginBottom: 4 }}><strong>{f.code}</strong> — {f.detail}</li>)}
        </ul>
        <div style={{ marginTop: 8, fontStyle: "italic", color: "#9AA5B1" }}>{c.note}</div>
      </div>
    </div>
  );
}

// ===========================================================================
// COMPOSANT — Crédits immobiliers en cours
// ===========================================================================
function CreditsImmobiliers({ interetsAnnuels }) {
  const capitalTotal = CREDITS.reduce((s, c) => s + c.capital, 0);
  const mensualiteTotale = CREDITS.reduce((s, c) => s + c.mensualite + c.assurance, 0);
  const empruntTotal = CREDITS.reduce((s, c) => s + c.emprunte, 0);
  const rembourse = empruntTotal - capitalTotal;

  return (
    <div>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 16 }}>
        <Kpi label="Capital restant dû" valeur={eur(capitalTotal)} sous={`sur ${eur(empruntTotal)} empruntés`} dark />
        <Kpi label="Mensualité totale" valeur={eur(mensualiteTotale)} sous="assurances comprises" />
        <Kpi label="Déjà remboursé" valeur={eur(rembourse)} sous={pct(rembourse / empruntTotal) + " du capital"} accent={MINT_DARK} />
        <Kpi label="Intérêts annuels" valeur={eur(interetsAnnuels)} sous="déductibles au réel" accent="#2563C9" />
      </div>

      <div style={{ marginBottom: 16 }}>
        <EnClair>
          Vos intérêts d'emprunt sont <strong>déductibles de vos loyers</strong> dans tous les régimes réels
          (réel foncier, LMNP réel, Jeanbrun). C'est précisément ce qui rend le réel plus intéressant que le micro
          quand vous êtes à crédit — le simulateur les reprend automatiquement.
        </EnClair>
      </div>

      <div style={{ overflowX: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 13, minWidth: 660 }}>
          <thead>
            <tr style={{ color: "#9AA5B1", fontSize: 11.5, textAlign: "left" }}>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Bien</th>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Capital restant</th>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Taux</th>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Mensualité</th>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Avancement</th>
              <th style={{ padding: "8px 10px", fontWeight: 600 }}>Fin</th>
            </tr>
          </thead>
          <tbody>
            {CREDITS.map((c, i) => {
              const avance = (c.total - c.restantes) / c.total;
              return (
                <tr key={i} style={{ borderTop: "1px solid #F1F4F6" }}>
                  <td style={{ padding: "13px 10px", fontWeight: 600, color: NAVY }}>{c.bien}
                    <div style={{ fontSize: 10.5, color: "#9AA5B1", fontWeight: 400 }}>
                      emprunté {eur(c.emprunte)}</div></td>
                  <td style={{ padding: "13px 10px", color: NAVY }}>{eur(c.capital)}</td>
                  <td style={{ padding: "13px 10px" }}>
                    <span style={{ background: c.taux < 2.5 ? "#E7F8EE" : "#EAF1FB",
                      color: c.taux < 2.5 ? MINT_DARK : "#2563C9", borderRadius: 999, padding: "3px 9px",
                      fontSize: 12, fontWeight: 600 }}>{c.taux.toFixed(2).replace(".", ",")} %</span></td>
                  <td style={{ padding: "13px 10px", color: NAVY }}>{c.mensualite} €
                    <div style={{ fontSize: 10.5, color: "#9AA5B1" }}>+ {c.assurance} € assur.</div></td>
                  <td style={{ padding: "13px 10px", minWidth: 130 }}>
                    <div style={{ height: 6, background: "#EDF1F4", borderRadius: 999, overflow: "hidden" }}>
                      <div style={{ width: `${Math.round(avance * 100)}%`, height: "100%", background: MINT_DARK }} />
                    </div>
                    <div style={{ fontSize: 10.5, color: "#9AA5B1", marginTop: 4 }}>
                      {c.total - c.restantes}/{c.total} échéances · {Math.round(avance * 100)} %</div>
                  </td>
                  <td style={{ padding: "13px 10px", color: "#67717E" }}>{c.fin}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <p style={{ fontSize: 11, color: "#9AA5B1", marginTop: 14, lineHeight: 1.55 }}>
        Intérêts annuels estimés à partir du capital restant dû et du taux nominal — le montant exact figure sur
        l'échéancier annuel de votre banque, seul document opposable à l'administration fiscale.
      </p>
    </div>
  );
}

// ===========================================================================
// ÉCRAN — GESTION / FISCALITÉ
// ===========================================================================
const VEILLE_FISCALE = [
  { date: "20 février 2026", type: "Loi de finances", titre: "Création du statut du bailleur privé « Jeanbrun »",
    resume: "L'article 47 de la loi n° 2026-103 du 19/02/2026 ouvre l'amortissement à la location nue (résidence principale, immeuble collectif) : 3 à 5,5 %/an sur 80 % du prix, plafond 8 000 à 12 000 €, engagement 9 ans, loyers plafonnés. Applicable aux acquisitions du 21/02/2026 au 31/12/2028.",
    tag: "Location nue", source: "Légifrance — loi n° 2026-103 du 19/02/2026, art. 47" },
  { date: "30 décembre 2025", type: "LFSS 2026", titre: "Prélèvements sociaux : 18,6 % en meublé, 17,2 % maintenus en location nue",
    resume: "La loi de financement de la sécurité sociale pour 2026 (n° 2025-1403, art. 12) relève la CSG sur les revenus du capital de 9,2 % à 10,6 %, portant les prélèvements sociaux à 18,6 %. Cette hausse frappe les revenus de location meublée (LMNP/LMP), imposés en BIC. Par exception, la CSG reste à 9,2 % — soit 17,2 % au total — sur les revenus fonciers issus de la location nue et sur les plus-values immobilières des particuliers. Applicable dès l'imposition des revenus 2025 pour les revenus du patrimoine.",
    tag: "Prélèvements sociaux", source: "Légifrance — loi n° 2025-1403 du 30/12/2025, art. 12" },
  { date: "24 mars 2026", type: "Réponse ministérielle", titre: "LMNP — les amortissements antérieurs à 2025 aussi réintégrés",
    resume: "La réponse ministérielle Mette (question n° 10097, JOAN) confirme que la réintégration des amortissements dans la plus-value s'applique à toutes les cessions depuis le 15/02/2025, quelle que soit la date de mise en location.",
    tag: "LMNP", source: "questions.assemblee-nationale.fr — RM n° 10097" },
  { date: "14 février 2025", type: "Loi de finances", titre: "LF 2025 — réintégration des amortissements LMNP dans la plus-value",
    resume: "L'article 84 de la loi n° 2025-127 aligne le calcul des plus-values LMNP au réel sur celui des professionnels : le prix d'acquisition est diminué des amortissements déduits, pour les cessions à compter du 15/02/2025.",
    tag: "Fiscalité", source: "Légifrance — loi n° 2025-127 du 14/02/2025, art. 84" },
  { date: "19 novembre 2024", type: "Loi", titre: "Loi Le Meur — fiscalité des meublés de tourisme durcie",
    resume: "La loi n° 2024-1039 réduit les abattements micro-BIC dès les revenus 2025 : 50 % (plafond 77 700 €) pour les meublés classés, 30 % (plafond 15 000 €) pour les non-classés. Enregistrement national obligatoire au 20/05/2026.",
    tag: "Meublé tourisme", source: "Légifrance — loi n° 2024-1039 du 19/11/2024" },
  { date: "1 janvier 2025", type: "Loi", titre: "Interdiction de louer les logements classés G au DPE",
    resume: "En application de la loi Climat et Résilience n° 2021-1104, les logements classés G ne peuvent plus être mis en location depuis le 1er janvier 2025 ; les F suivront au 1er janvier 2028, les E au 1er janvier 2034.",
    tag: "DPE", source: "Légifrance — loi n° 2021-1104 du 22/08/2021" },
];

function Fiscalite({ onToast }) {
  const [onglet, setOnglet] = useState("regimes");

  // Intérêts annuels estimés à partir des crédits en cours — repris par le simulateur
  const interetsAnnuels = Math.round(CREDITS.reduce((s, c) => s + c.capital * (c.taux / 100), 0));
  const loyersAnnuels = 39120;
  const capitalTotal = CREDITS.reduce((s, c) => s + c.capital, 0);

  const onglets = [
    { id: "regimes", label: "Régimes & statuts", icon: Scale },
    { id: "simulateur", label: "Simulateur annuel", icon: Percent },
    { id: "declaration", label: "Assistant déclaration", icon: ClipboardCheck },
    { id: "credits", label: "Crédits immobiliers", icon: Landmark },
    { id: "veille", label: "Veille juridique", icon: Gavel },
  ];
  const tabBtn = (active) => ({
    padding: "10px 16px", borderRadius: 10, cursor: "pointer", whiteSpace: "nowrap",
    border: active ? `1.5px solid ${MINT}` : "1px solid #EDF1F4",
    background: active ? "#F2FBF6" : "white",
    color: active ? MINT_DARK : "#67717E", fontSize: 13, fontWeight: 600,
    display: "inline-flex", alignItems: "center", gap: 7,
  });

  return (
    <div>
      <div style={{ marginBottom: 18 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: NAVY, margin: "0 0 4px" }}>Gestion — Fiscalité</h1>
        <p style={{ color: "#67717E", fontSize: 14.5, margin: 0 }}>
          Comprendre, comparer, déclarer. Tout ce qui touche à la fiscalité de vos biens, expliqué simplement
          et à jour du droit en vigueur (LF&nbsp;2026, LFSS&nbsp;2026, loi Le&nbsp;Meur).</p>
      </div>

      {/* Synthèse patrimoniale */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 18 }}>
        <Kpi label="Loyers annuels" valeur={eur(loyersAnnuels)} sous="portefeuille complet" />
        <Kpi label="Capital restant dû" valeur={eur(capitalTotal)} sous={`${CREDITS.length} crédits en cours`} />
        <Kpi label="Intérêts déductibles" valeur={eur(interetsAnnuels)} sous="par an, au régime réel" accent="#2563C9" />
        <Kpi label="Régime en cours" valeur="LMNP réel" sous="sur votre bien principal" dark />
      </div>

      {/* Disclaimer */}
      <div style={{ background: "#FFF6E5", border: "1px solid #F0C36D", borderLeft: `4px solid #C77A0A`,
        borderRadius: 12, padding: "13px 16px", marginBottom: 18, display: "flex", gap: 11, alignItems: "flex-start" }}>
        <AlertTriangle size={18} color="#C77A0A" style={{ flexShrink: 0, marginTop: 1 }} />
        <div style={{ fontSize: 12.5, color: "#8a5c14", lineHeight: 1.5 }}>
          <strong>Information indicative — ne constitue pas un conseil fiscal personnalisé.</strong> Les simulations
          reposent sur les textes en vigueur et des hypothèses simplifiées. Elles ne remplacent pas l'analyse d'un
          expert-comptable ou d'un avocat fiscaliste, ni les sources officielles (impots.gouv.fr, Légifrance, BOFiP).
        </div>
      </div>

      {/* Onglets */}
      <div style={{ display: "flex", gap: 8, marginBottom: 18, overflowX: "auto", paddingBottom: 2 }}>
        {onglets.map(o => { const Icon = o.icon;
          return <button key={o.id} onClick={() => setOnglet(o.id)} style={tabBtn(onglet === o.id)}>
            <Icon size={15} /> {o.label}</button>; })}
      </div>

      {onglet === "regimes" && (
        <div>
          <GuideChoix />
          <div style={CARD}>
            <SectionTitle icon={BookOpen} titre="Explorateur des régimes et statuts"
              sous="Tous les statuts juridiques et régimes fiscaux, expliqués en langage clair puis détaillés. Dépliez une carte pour le mécanisme, les formulaires et la base légale." />
            <RegimeExplorer />
          </div>
        </div>
      )}

      {onglet === "simulateur" && (
        <div style={CARD}>
          <SectionTitle icon={Percent} titre="Simulateur fiscal annuel"
            sous="Comparez l'imposition de votre bien selon chaque régime — nu, meublé, société — et voyez immédiatement lequel vous coûte le moins cher." />
          <SimulateurFiscal interetsCredits={interetsAnnuels} />
        </div>
      )}

      {onglet === "declaration" && (
        <div style={CARD}>
          <SectionTitle icon={ClipboardCheck} titre="Assistant déclaration d'impôt"
            sous="Le calcul détaillé étape par étape, les formulaires exacts à déposer, la CSG déductible, les réductions et crédits d'impôt, et le traitement de la TVA." />
          <AssistantDeclaration />
        </div>
      )}

      {onglet === "credits" && (
        <div style={CARD}>
          <SectionTitle icon={Landmark} titre="Crédits immobiliers en cours"
            sous="Suivi de vos emprunts, taux et échéances restantes — les intérêts alimentent automatiquement vos simulations fiscales." />
          <CreditsImmobiliers interetsAnnuels={interetsAnnuels} />
        </div>
      )}

      {onglet === "veille" && (
        <div style={CARD}>
          <SectionTitle icon={Gavel} titre="Veille juridique & fiscale"
            sous="Les dernières lois, décrets et réponses ministérielles qui touchent votre patrimoine, avec la source officielle."
            right={<span style={{ fontSize: 12, color: MINT_DARK, background: "#E7F8EE", borderRadius: 999,
              padding: "4px 11px", fontWeight: 600, display: "inline-flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 7, height: 7, borderRadius: 999, background: MINT_DARK }} /> À jour</span>} />
          <div style={{ display: "flex", flexDirection: "column", gap: 10 }}>
            {VEILLE_FISCALE.map((v, i) => (
              <div key={i} style={{ display: "flex", gap: 14, padding: 14, borderRadius: 12, background: BG }}>
                <div style={{ width: 42, height: 42, borderRadius: 10, flexShrink: 0, background: "white",
                  display: "flex", alignItems: "center", justifyContent: "center" }}>
                  <BookOpen size={19} color="#7A5AF8" /></div>
                <div style={{ flex: 1 }}>
                  <div style={{ display: "flex", alignItems: "center", gap: 8, marginBottom: 3, flexWrap: "wrap" }}>
                    <span style={{ fontSize: 11, fontWeight: 700, color: "#7A5AF8", background: "#EEEAFB",
                      borderRadius: 999, padding: "2px 8px" }}>{v.type}</span>
                    <span style={{ fontSize: 11, color: "#9AA5B1" }}>{v.date}</span>
                    <span style={{ fontSize: 11, color: "#67717E", background: "white", borderRadius: 999,
                      padding: "2px 8px", border: "1px solid #EDF1F4" }}>{v.tag}</span>
                  </div>
                  <div style={{ fontSize: 14, fontWeight: 600, color: NAVY }}>{v.titre}</div>
                  <div style={{ fontSize: 12.5, color: "#67717E", marginTop: 3, lineHeight: 1.45 }}>{v.resume}</div>
                  <div style={{ display: "flex", alignItems: "center", gap: 6, marginTop: 7 }}>
                    <BookOpen size={12} color="#9AA5B1" />
                    <span style={{ fontSize: 11, color: "#9AA5B1", fontStyle: "italic" }}>Source : {v.source}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div style={{ marginTop: 14 }}>
            <EnClair ton="ambre">
              Textes vérifiés aux sources officielles (Légifrance, service-public.gouv.fr, ANIL) à la date de mise à jour
              de cette version. La réglementation évolue en permanence : en production, cette veille sera actualisée en
              continu et validée par un juriste partenaire.
            </EnClair>
          </div>
        </div>
      )}
    </div>
  );
}


// ---------------------------------------------------------------------------
// ÉCRAN 6 — VUE LOCATAIRE (Léa)
// ---------------------------------------------------------------------------
function TenantView({ onBack, onToast }) {
  const [incident, setIncident] = useState(false);
  const [tab, setTab] = useState("logement"); // logement | messages | documents
  const [draft, setDraft] = useState("");
  // Conversation vue côté locataire (Léa) avec son propriétaire Marc — miroir de conv1
  const [msgs, setMsgs] = useState([
    { de: "eux", texte: "Bonjour Léa, avez-vous bien reçu la quittance de novembre ?", heure: "Hier 09:10" },
    { de: "moi", texte: "Bonjour Marc, oui je l'ai bien reçue, merci !", heure: "Hier 09:22" },
    { de: "moi", texte: "Par contre le radiateur du salon ne chauffe plus depuis ce matin. Je vous envoie une photo.", heure: "10:15" },
    { de: "moi", type: "image", nom: "radiateur-salon.jpg", heure: "10:16" },
    { de: "eux", texte: "Merci Léa pour la photo. Je contacte le chauffagiste partenaire dès aujourd'hui, il vous appellera pour fixer un RDV avant la fin de la semaine.", heure: "10:40" },
    { de: "moi", texte: "Parfait, merci beaucoup ! 🙏", heure: "10:44" },
  ]);
  function sendMsg() {
    if (!draft.trim()) return;
    setMsgs(m => [...m, { de: "moi", texte: draft, heure: "À l'instant" }]);
    setDraft("");
  }
  const tabs = [
    { id: "logement", label: "Mon logement", icon: Home },
    { id: "messages", label: "Messagerie", icon: MessageSquare },
    { id: "documents", label: "Mes documents", icon: FileText },
  ];
  return (
    <div style={{ minHeight: "100vh", background: BG }}>
      <header style={{ background: NAVY, padding: "16px 24px", display: "flex", alignItems: "center", gap: 12 }}>
        <button onClick={onBack} style={{ background: "none", border: "none", cursor: "pointer" }}>
          <ArrowLeft size={20} color="white" /></button>
        <div style={{ display: "flex", alignItems: "center", gap: 9 }}>
          <div style={{ width: 30, height: 30, borderRadius: 8, background: MINT,
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <LogoMark size={17} /></div>
          <span style={{ color: "white", fontSize: 17, fontWeight: 700 }}>Immo<span style={{ color: MINT }}>facile</span></span>
        </div>
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{ width: 34, height: 34, borderRadius: 999, background: "rgba(255,255,255,0.15)", color: "white",
            display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 13 }}>L</div>
          <span style={{ color: "white", fontSize: 13.5, fontWeight: 500 }}>Léa Petit</span>
        </div>
      </header>

      <div style={{ maxWidth: 760, margin: "0 auto", padding: 24 }}>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 7, background: "#EAF1FB", borderRadius: 999,
          padding: "5px 12px", marginBottom: 18 }}>
          <User size={13} color="#2563C9" />
          <span style={{ fontSize: 12.5, color: "#2563C9", fontWeight: 600 }}>Espace locataire · aperçu démo</span>
        </div>

        {/* Onglets locataire */}
        <div style={{ display: "flex", gap: 6, background: "white", borderRadius: 12, padding: 5,
          border: "1px solid #EDF1F4", marginBottom: 18 }}>
          {tabs.map(t => {
            const Icon = t.icon; const active = tab === t.id;
            return (
              <button key={t.id} onClick={() => setTab(t.id)} style={{
                flex: 1, display: "flex", alignItems: "center", justifyContent: "center", gap: 8,
                padding: "10px 12px", borderRadius: 9, border: "none", cursor: "pointer", fontSize: 13.5,
                fontWeight: active ? 600 : 500, background: active ? NAVY : "transparent",
                color: active ? "white" : "#67717E", transition: "background 0.15s" }}>
                <Icon size={16} /> {t.label}
                {t.id === "messages" && (
                  <span style={{ width: 7, height: 7, borderRadius: 999, background: MINT,
                    display: active ? "none" : "block" }} />
                )}
              </button>
            );
          })}
        </div>

        {tab === "logement" && (<>
        {/* Mon logement */}
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 24, marginBottom: 18 }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, color: NAVY, margin: "0 0 18px" }}>Mon logement</h2>
          <div style={{ display: "flex", gap: 16, marginBottom: 20, flexWrap: "wrap" }}>
            <div style={{ flex: 1, minWidth: 180 }}>
              <div style={{ fontSize: 12, color: "#9AA5B1" }}>Adresse</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: NAVY }}>3 cours d'Albret, Bordeaux</div>
            </div>
            <div><div style={{ fontSize: 12, color: "#9AA5B1" }}>Loyer mensuel</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: NAVY }}>1 050 € CC</div></div>
            <div><div style={{ fontSize: 12, color: "#9AA5B1" }}>Entrée</div>
              <div style={{ fontSize: 15, fontWeight: 600, color: NAVY }}>Janv. 2023</div></div>
          </div>
          <div style={{ fontSize: 13, fontWeight: 600, color: NAVY, marginBottom: 10 }}>Mes 3 derniers paiements</div>
          {["Novembre 2025", "Octobre 2025", "Septembre 2025"].map((m, i) => (
            <div key={m} style={{ display: "flex", justifyContent: "space-between", alignItems: "center",
              padding: "10px 0", borderTop: i === 0 ? "none" : "1px solid #F1F4F6" }}>
              <span style={{ fontSize: 13.5, color: NAVY }}>{m}</span>
              <span style={{ fontSize: 12, color: MINT_DARK, background: "#E7F8EE", borderRadius: 999,
                padding: "3px 11px", fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}>
                <Check size={13} /> Payé</span>
            </div>
          ))}
          <button onClick={() => setIncident(true)} style={{ marginTop: 20, width: "100%", background: NAVY, color: "white",
            border: "none", borderRadius: 11, padding: "13px", fontSize: 14, fontWeight: 600, cursor: "pointer",
            display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
            <Wrench size={17} /> Signaler un incident</button>
        </div>
        </>)}

        {tab === "messages" && (
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", overflow: "hidden",
          display: "flex", flexDirection: "column", height: 540 }}>
          {/* En-tête conversation */}
          <div style={{ padding: "14px 20px", borderBottom: "1px solid #EDF1F4", display: "flex", alignItems: "center", gap: 12 }}>
            <div style={{ width: 42, height: 42, borderRadius: 999, background: NAVY, color: "white",
              display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 600, fontSize: 14 }}>MR</div>
            <div>
              <div style={{ fontSize: 14.5, fontWeight: 600, color: NAVY }}>Marc Rivière</div>
              <div style={{ fontSize: 12, color: "#9AA5B1" }}>Propriétaire · 3 cours d'Albret</div>
            </div>
            <span style={{ marginLeft: "auto", fontSize: 11.5, color: MINT_DARK, background: "#E7F8EE",
              borderRadius: 999, padding: "3px 10px", fontWeight: 600, display: "flex", alignItems: "center", gap: 5 }}>
              <span style={{ width: 6, height: 6, borderRadius: 999, background: MINT_DARK }} /> En ligne</span>
          </div>
          {/* Fil */}
          <div style={{ flex: 1, overflowY: "auto", padding: 20, background: BG, display: "flex",
            flexDirection: "column", gap: 12 }}>
            {msgs.map((m, i) => (
              <div key={i} style={{ display: "flex", justifyContent: m.de === "moi" ? "flex-end" : "flex-start" }}>
                {m.type === "image" ? (
                  <div style={{ maxWidth: "70%" }}>
                    <div style={{ background: "white", borderRadius: 14, padding: 8, border: "1px solid #EDF1F4" }}>
                      <div style={{ width: 200, height: 130, borderRadius: 9, background: "linear-gradient(135deg,#dbe4ec,#c3d0dc)",
                        display: "flex", alignItems: "center", justifyContent: "center", flexDirection: "column", gap: 6 }}>
                        <ImageIcon size={28} color="#8A97A6" />
                        <span style={{ fontSize: 11.5, color: "#67717E", fontWeight: 500 }}>{m.nom}</span>
                      </div>
                    </div>
                    <div style={{ fontSize: 10.5, color: "#9AA5B1", marginTop: 4, textAlign: "right" }}>{m.heure}</div>
                  </div>
                ) : (
                  <div style={{ maxWidth: "70%" }}>
                    <div style={{ background: m.de === "moi" ? NAVY : "white", color: m.de === "moi" ? "white" : NAVY,
                      borderRadius: 14, padding: "11px 15px", fontSize: 14, lineHeight: 1.45,
                      border: m.de === "moi" ? "none" : "1px solid #EDF1F4" }}>{m.texte}</div>
                    <div style={{ fontSize: 10.5, color: "#9AA5B1", marginTop: 4,
                      textAlign: m.de === "moi" ? "right" : "left" }}>{m.heure}</div>
                  </div>
                )}
              </div>
            ))}
          </div>
          {/* Saisie */}
          <div style={{ padding: 14, borderTop: "1px solid #EDF1F4", display: "flex", gap: 10, alignItems: "center" }}>
            <button style={{ background: "none", border: "none", cursor: "pointer" }}><Paperclip size={19} color="#9AA5B1" /></button>
            <input value={draft} onChange={e => setDraft(e.target.value)} onKeyDown={e => e.key === "Enter" && sendMsg()}
              placeholder="Écrire à votre propriétaire…" style={{ flex: 1, border: "1px solid #EAEEF1", borderRadius: 11,
              padding: "11px 15px", fontSize: 14, outline: "none", color: NAVY }} />
            <button onClick={sendMsg} style={{ background: MINT, border: "none", borderRadius: 11, width: 42, height: 42,
              cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}>
              <Send size={18} color={NAVY} /></button>
          </div>
        </div>
        )}

        {tab === "documents" && (
        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 24 }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, color: NAVY, margin: "0 0 16px" }}>Mes documents</h2>
          {["Bail signé", "Quittance — Novembre 2025", "Quittance — Octobre 2025", "Quittance — Septembre 2025"].map((d, i) => (
            <div key={d} style={{ display: "flex", alignItems: "center", gap: 12, padding: "12px 0",
              borderTop: i === 0 ? "none" : "1px solid #F1F4F6" }}>
              <div style={{ width: 38, height: 38, borderRadius: 10, background: "#EAF1FB",
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                <FileText size={18} color="#2563C9" /></div>
              <span style={{ flex: 1, fontSize: 14, fontWeight: 500, color: NAVY }}>{d}</span>
              <button onClick={() => onToast("Fichier simulé — non disponible en version démo")}
                style={{ background: BG, border: "none", borderRadius: 9, padding: "8px 12px", cursor: "pointer",
                display: "flex", alignItems: "center", gap: 6, fontSize: 13, fontWeight: 600, color: NAVY }}>
                <Download size={15} /> Télécharger</button>
            </div>
          ))}
        </div>
        )}
      </div>

      {incident && (
        <Modal onClose={() => setIncident(false)} title="Signaler un incident">
          <div style={{ marginBottom: 16 }}>
            <label style={{ fontSize: 13, fontWeight: 600, color: NAVY, display: "block", marginBottom: 7 }}>Description du problème</label>
            <textarea placeholder="Ex : le radiateur du salon ne chauffe plus…" rows={3} style={{ width: "100%",
              border: "1px solid #EAEEF1", borderRadius: 11, padding: "11px 14px", fontSize: 14, outline: "none",
              resize: "vertical", boxSizing: "border-box", fontFamily: "inherit", color: NAVY }} />
          </div>
          <div style={{ border: "1.5px dashed #C7CFD8", borderRadius: 11, padding: 20, textAlign: "center", marginBottom: 20, cursor: "pointer" }}>
            <ImageIcon size={26} color="#9AA5B1" style={{ marginBottom: 6 }} />
            <div style={{ fontSize: 13.5, color: "#67717E", fontWeight: 500 }}>Ajouter une photo</div>
            <div style={{ fontSize: 11.5, color: "#9AA5B1" }}>JPG, PNG — simulé en démo</div>
          </div>
          <button onClick={() => { setIncident(false); onToast("Incident envoyé à votre propriétaire"); }}
            style={{ width: "100%", background: MINT, color: NAVY, border: "none", borderRadius: 11, padding: "13px",
            fontSize: 14.5, fontWeight: 700, cursor: "pointer" }}>Envoyer au propriétaire</button>
        </Modal>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN — OUTILS & SIMULATEURS
// ---------------------------------------------------------------------------

// Simulateur de prêt (mensualité, coût total, tableau d'amortissement condensé)
// ===========================================================================
// MODULE OUTILS & SIMULATEURS — 15 calculateurs regroupés en 4 familles.
// Paramètres à jour : LF 2026, LFSS 2026, barème notarial, IRL INSEE.
// ===========================================================================

// --- Paramètres de référence ----------------------------------------------
const DMTO = { ancien_majore: 0.0632, ancien_standard: 0.0581, neuf: 0.00715 };
const EMOL_TRANCHES = [
  { max: 6500, taux: 0.03870 },
  { max: 17000, taux: 0.01596 },
  { max: 60000, taux: 0.01064 },
  { max: Infinity, taux: 0.00799 },
];
const PV_IR = 0.19;
const PV_PS = 0.172;
const ENDETTEMENT_MAX = 0.35;

// Plafonds de loyer Pinel 2026 (€/m², indicatifs — servent aussi de référence
// au niveau « intermédiaire » du statut bailleur privé)
const PLAFONDS_ZONE = { "A bis": 19.51, "A": 14.49, "B1": 11.68, "B2 / C": 10.15 };

// Indices IRL publiés par l'INSEE (série 001515333, base 100 : T4 1998)
const IRL_INDICES = [
  { t: "T2 2026", v: 148.37 },
  { t: "T1 2026", v: 146.60 },
  { t: "T2 2025", v: 146.68 },
  { t: "T1 2025", v: 145.47 },
];

// --- Fonctions de calcul ---------------------------------------------------
function mensualite(capital, tauxAnnuel, annees) {
  const i = tauxAnnuel / 100 / 12, n = annees * 12;
  if (capital <= 0 || n <= 0) return 0;
  if (i === 0) return capital / n;
  return (capital * i) / (1 - Math.pow(1 + i, -n));
}
function capitalEmpruntable(mens, tauxAnnuel, annees) {
  const i = tauxAnnuel / 100 / 12, n = annees * 12;
  if (mens <= 0 || n <= 0) return 0;
  if (i === 0) return mens * n;
  return mens * (1 - Math.pow(1 + i, -n)) / i;
}
// Échéancier annuel : capital, intérêts, solde restant dû
function echeancier(capital, tauxAnnuel, annees, assuranceMens) {
  const i = tauxAnnuel / 100 / 12, n = annees * 12;
  const m = mensualite(capital, tauxAnnuel, annees);
  let solde = capital;
  const parAnnee = [];
  for (let a = 1; a <= annees; a++) {
    let cap = 0, int = 0;
    for (let mois = 0; mois < 12 && (a - 1) * 12 + mois < n; mois++) {
      const interet = solde * i;
      const principal = m - interet;
      int += interet; cap += principal; solde -= principal;
    }
    parAnnee.push({ annee: a, capital: cap, interets: int,
      assurance: assuranceMens * 12, solde: Math.max(0, solde) });
  }
  return { mensualite: m, parAnnee };
}
// Émoluments du notaire (barème dégressif, HT)
function emoluments(prix) {
  let reste = prix, bas = 0, total = 0;
  for (const t of EMOL_TRANCHES) {
    const hauteur = Math.min(prix, t.max) - bas;
    if (hauteur > 0) total += hauteur * t.taux;
    bas = t.max;
    if (prix <= t.max) break;
  }
  return total;
}
// Abattements plus-value pour durée de détention
function abattementPV(annees) {
  let ir = 0, ps = 0;
  if (annees >= 22) ir = 1;
  else if (annees > 5) ir = Math.min(1, (annees - 5) * 0.06);
  if (annees >= 30) ps = 1;
  else if (annees > 5) {
    ps = Math.min(16, annees - 5) * 0.0165;
    if (annees >= 22) ps += 0.016;
    if (annees > 22) ps += Math.min(8, annees - 22) * 0.09;
  }
  return { ir: Math.min(1, ir), ps: Math.min(1, ps) };
}
function surtaxePV(pvNetteIR) {
  if (pvNetteIR <= 50000) return 0;
  const tr = [[100000, 0.02], [150000, 0.03], [200000, 0.04], [250000, 0.05], [Infinity, 0.06]];
  for (const [plafond, taux] of tr) if (pvNetteIR <= plafond) return pvNetteIR * taux;
  return pvNetteIR * 0.06;
}

// --- Briques d'interface ---------------------------------------------------
const T_INPUT = { width: "100%", border: "1px solid #EAEEF1", borderRadius: 10, padding: "10px 13px",
  fontSize: 14, color: NAVY, outline: "none", boxSizing: "border-box", fontFamily: "inherit" };
const T_LABEL = { fontSize: 12, fontWeight: 600, color: "#67717E", display: "block", marginBottom: 6 };

function TField({ label, value, onChange, unit, aide, step, options, type }) {
  return (
    <div>
      <label style={T_LABEL}>{label}</label>
      {options ? (
        <select value={value} onChange={e => onChange(e.target.value)} style={{ ...T_INPUT, cursor: "pointer" }}>
          {options.map(o => <option key={o[0]} value={o[0]}>{o[1]}</option>)}
        </select>
      ) : (
        <div style={{ position: "relative" }}>
          <input type={type || "number"} step={step || "any"} value={value}
            onChange={e => onChange(type === "text" ? e.target.value : Math.max(0, +e.target.value || 0))}
            style={T_INPUT} />
          {unit && <span style={{ position: "absolute", right: 12, top: 11, fontSize: 13, color: "#9AA5B1" }}>{unit}</span>}
        </div>
      )}
      {aide && <div style={{ fontSize: 10.5, color: "#9AA5B1", marginTop: 3 }}>{aide}</div>}
    </div>
  );
}
function TGrid({ children, min = 150 }) {
  return <div style={{ display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(${min}px, 1fr))`,
    gap: 13, marginBottom: 16 }}>{children}</div>;
}
function TRes({ label, valeur, sous, accent, dark }) {
  return (
    <div style={{ background: dark ? NAVY : "white", border: dark ? "none" : "1px solid #EDF1F4",
      borderRadius: 12, padding: "14px 16px", minWidth: 0 }}>
      <div style={{ fontSize: 11.5, color: dark ? "rgba(255,255,255,0.6)" : "#9AA5B1", fontWeight: 600 }}>{label}</div>
      <div style={{ fontSize: 21, fontWeight: 700, marginTop: 3, color: dark ? "white" : accent || NAVY }}>{valeur}</div>
      {sous && <div style={{ fontSize: 11, color: dark ? "rgba(255,255,255,0.55)" : "#9AA5B1", marginTop: 2 }}>{sous}</div>}
    </div>
  );
}
function TNote({ children }) {
  return <p style={{ fontSize: 11, color: "#9AA5B1", marginTop: 14, lineHeight: 1.55 }}>{children}</p>;
}

// ===========================================================================
// FAMILLE 1 — ÉTUDIER UNE OPÉRATION
// ===========================================================================

function OutilJustePrix() {
  const [loyer, setLoyer] = useState(750);
  const [travaux, setTravaux] = useState(15000);
  const [cible, setCible] = useState(10);
  const [ancien, setAncien] = useState("oui");

  const loyerAnnuel = loyer * 12;
  const budgetMax = cible > 0 ? loyerAnnuel / (cible / 100) : 0;
  const tauxNotaire = ancien === "oui" ? 0.075 : 0.025;
  // budget = (prix × (1 + frais)) + travaux  →  prix = (budget − travaux) / (1 + frais)
  const prixMax = Math.max(0, (budgetMax - travaux) / (1 + tauxNotaire));
  const fraisNotaire = prixMax * tauxNotaire;

  return (
    <div>
      <TGrid>
        <TField label="Loyer mensuel après travaux" value={loyer} onChange={setLoyer} unit="€" aide="Hors charges" />
        <TField label="Montant des travaux" value={travaux} onChange={setTravaux} unit="€" aide="Remise en état" />
        <TField label="Rentabilité brute visée" value={cible} onChange={setCible} unit="%" aide="10 % est un repère courant" />
        <TField label="Bien ancien ?" value={ancien} onChange={setAncien}
          options={[["oui", "Ancien (frais ≈ 7,5 %)"], ["non", "Neuf (frais ≈ 2,5 %)"]]} />
      </TGrid>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
        <TRes label="Prix d'achat maximum" valeur={eur(prixMax)} sous="pour tenir votre objectif" dark />
        <TRes label="Frais d'acquisition" valeur={eur(fraisNotaire)} sous="estimation" />
        <TRes label="Budget total engagé" valeur={eur(budgetMax)} sous="prix + frais + travaux" accent={MINT_DARK} />
        <TRes label="Loyer annuel" valeur={eur(loyerAnnuel)} sous={`${cible} % du budget`} />
      </div>
      <div style={{ marginTop: 14 }}>
        <EnClair>
          On raisonne à l'envers : on part du loyer que le bien peut produire, on fixe la rentabilité qu'on veut,
          et on en déduit <strong>le prix à ne pas dépasser</strong>. Au-dessus, l'opération ne tient plus — c'est
          votre plafond de négociation, pas une estimation de valeur du marché.
        </EnClair>
      </div>
      <TNote>La rentabilité brute ne tient compte ni des charges, ni de la fiscalité, ni de la vacance.
        Un bien à 10 % brut tombe souvent entre 5 et 7 % net. Utilisez le calculateur de rendement pour affiner.</TNote>
    </div>
  );
}

function OutilRendement() {
  const [prix, setPrix] = useState(180000);
  const [frais, setFrais] = useState(13500);
  const [travaux, setTravaux] = useState(10000);
  const [loyer, setLoyer] = useState(750);
  const [charges, setCharges] = useState(900);
  const [taxe, setTaxe] = useState(1100);
  const [assurance, setAssurance] = useState(320);
  const [gestion, setGestion] = useState(0);
  const [vacance, setVacance] = useState(4);

  const invest = prix + frais + travaux;
  const loyerAnnuel = loyer * 12;
  const loyerEncaisse = loyerAnnuel * (1 - vacance / 100);
  const chargesTot = charges + taxe + assurance + gestion;
  const brut = invest > 0 ? (loyerAnnuel / invest) * 100 : 0;
  const net = invest > 0 ? ((loyerEncaisse - chargesTot) / invest) * 100 : 0;

  return (
    <div>
      <TGrid>
        <TField label="Prix d'achat" value={prix} onChange={setPrix} unit="€" />
        <TField label="Frais d'acquisition" value={frais} onChange={setFrais} unit="€" aide="Notaire, agence" />
        <TField label="Travaux" value={travaux} onChange={setTravaux} unit="€" />
        <TField label="Loyer mensuel" value={loyer} onChange={setLoyer} unit="€" aide="Hors charges" />
        <TField label="Charges annuelles" value={charges} onChange={setCharges} unit="€" aide="Copropriété non récupérable" />
        <TField label="Taxe foncière" value={taxe} onChange={setTaxe} unit="€" />
        <TField label="Assurances (PNO, GLI)" value={assurance} onChange={setAssurance} unit="€" />
        <TField label="Frais de gestion" value={gestion} onChange={setGestion} unit="€" aide="0 si autogestion" />
        <TField label="Vacance locative" value={vacance} onChange={setVacance} unit="%" aide="Marge de sécurité" />
      </TGrid>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
        <TRes label="Rendement brut" valeur={brut.toFixed(2).replace(".", ",") + " %"} sous="loyers / investissement" />
        <TRes label="Rendement net de charges" valeur={net.toFixed(2).replace(".", ",") + " %"}
          sous="avant impôt" accent={net >= 5 ? MINT_DARK : "#C77A0A"} dark />
        <TRes label="Investissement total" valeur={eur(invest)} sous="prix + frais + travaux" />
        <TRes label="Revenu net annuel" valeur={eur(loyerEncaisse - chargesTot)} sous="avant crédit et impôt" />
      </div>
      <div style={{ marginTop: 14 }}>
        <EnClair>
          Le rendement <strong>brut</strong> sert à comparer vite des annonces. Le rendement <strong>net</strong> est
          celui qui compte : il retire les charges que vous ne récupérez pas et la vacance. L'écart entre les deux
          est souvent de 2 à 3 points.
        </EnClair>
      </div>
      <TNote>Rendement net avant financement et fiscalité. Pour la rentabilité réelle après crédit et impôt,
        passez par « Rentabilité et cash-flow ».</TNote>
    </div>
  );
}

function OutilAcheterLouer() {
  const [prix, setPrix] = useState(250000);
  const [apport, setApport] = useState(30000);
  const [taux, setTaux] = useState(3.4);
  const [duree, setDuree] = useState(20);
  const [loyerAlt, setLoyerAlt] = useState(900);
  const [chargesProprio, setChargesProprio] = useState(2400);
  const [revalo, setRevalo] = useState(1.5);
  const [rendementEpargne, setRendementEpargne] = useState(3);
  const [horizon, setHorizon] = useState(10);

  const frais = prix * 0.075;
  const emprunt = Math.max(0, prix + frais - apport);
  const mens = mensualite(emprunt, taux, duree);
  const ech = echeancier(emprunt, taux, duree, 0);

  // ACHAT : décaissé sur l'horizon − patrimoine net à la fin
  const anneesEff = Math.min(horizon, duree);
  const soldeRestant = ech.parAnnee[anneesEff - 1] ? ech.parAnnee[anneesEff - 1].solde : 0;
  const decaisseAchat = apport + mens * 12 * anneesEff + chargesProprio * horizon;
  const valeurBien = prix * Math.pow(1 + revalo / 100, horizon);
  const patrimoine = valeurBien - soldeRestant;
  const coutAchat = decaisseAchat - patrimoine;

  // LOCATION : loyers versés − épargne capitalisée (apport + différentiel placé)
  const differentiel = Math.max(0, mens + chargesProprio / 12 - loyerAlt);
  const r = rendementEpargne / 100;
  const capitalApport = apport * Math.pow(1 + r, horizon);
  const capitalDiff = r > 0
    ? differentiel * 12 * ((Math.pow(1 + r, horizon) - 1) / r)
    : differentiel * 12 * horizon;
  const loyersVerses = loyerAlt * 12 * horizon;
  const coutLocation = loyersVerses - (capitalApport - apport) - (capitalDiff - differentiel * 12 * horizon);

  const achatGagne = coutAchat < coutLocation;

  return (
    <div>
      <TGrid>
        <TField label="Prix du bien" value={prix} onChange={setPrix} unit="€" />
        <TField label="Apport" value={apport} onChange={setApport} unit="€" />
        <TField label="Taux du crédit" value={taux} onChange={setTaux} unit="%" step="0.05" />
        <TField label="Durée du crédit" value={duree} onChange={setDuree} unit="ans" />
        <TField label="Loyer si vous louiez" value={loyerAlt} onChange={setLoyerAlt} unit="€" aide="Bien équivalent" />
        <TField label="Charges de propriétaire" value={chargesProprio} onChange={setChargesProprio} unit="€/an"
          aide="Taxe foncière, copro, entretien" />
        <TField label="Revalorisation du bien" value={revalo} onChange={setRevalo} unit="%/an" step="0.1" />
        <TField label="Rendement de l'épargne" value={rendementEpargne} onChange={setRendementEpargne} unit="%/an" step="0.1"
          aide="Si vous placiez l'apport" />
        <TField label="Horizon de comparaison" value={horizon} onChange={setHorizon} unit="ans" />
      </TGrid>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))", gap: 12, marginBottom: 14 }}>
        <TRes label="Coût net — Acheter" valeur={eur(coutAchat)} sous={`sur ${horizon} ans`}
          accent={achatGagne ? MINT_DARK : NAVY} dark={achatGagne} />
        <TRes label="Coût net — Louer" valeur={eur(coutLocation)} sous={`sur ${horizon} ans`}
          accent={!achatGagne ? MINT_DARK : NAVY} dark={!achatGagne} />
        <TRes label="Écart" valeur={eur(Math.abs(coutAchat - coutLocation))}
          sous={achatGagne ? "en faveur de l'achat" : "en faveur de la location"} />
        <TRes label="Mensualité de crédit" valeur={eur(mens)} sous={`sur ${duree} ans`} />
      </div>

      <EnClair>
        Acheter n'est pas « jeter moins d'argent par les fenêtres » : c'est arbitrer entre des mensualités qui
        construisent du patrimoine et un loyer qui laisse l'épargne disponible. Sur {horizon} ans et avec ces
        hypothèses, <strong>{achatGagne ? "l'achat" : "la location"} ressort gagnant de {eur(Math.abs(coutAchat - coutLocation))}</strong>.
        Le résultat bascule vite : testez une revalorisation à 0 %.
      </EnClair>
      <TNote>Modèle simplifié : hors fiscalité, hors frais de revente (agence, diagnostics), hors mobilité
        professionnelle. La durée de détention est le facteur le plus déterminant — en dessous de 6-7 ans, les frais
        d'acquisition sont rarement amortis.</TNote>
    </div>
  );
}

function OutilCashflow() {
  const [prix, setPrix] = useState(180000);
  const [apport, setApport] = useState(20000);
  const [taux, setTaux] = useState(3.4);
  const [duree, setDuree] = useState(20);
  const [assur, setAssur] = useState(30);
  const [loyer, setLoyer] = useState(750);
  const [chargesMens, setChargesMens] = useState(75);
  const [taxe, setTaxe] = useState(1100);
  const [tmi, setTmi] = useState(30);
  const [regime, setRegime] = useState("lmnp_reel");

  const frais = prix * 0.075;
  const emprunt = Math.max(0, prix + frais - apport);
  const mens = mensualite(emprunt, taux, duree);
  const ech = echeancier(emprunt, taux, duree, assur);
  const an1 = ech.parAnnee[0] || { capital: 0, interets: 0 };

  const loyerAnnuel = loyer * 12;
  const chargesAnnuelles = chargesMens * 12 + taxe;
  const amort = regime === "lmnp_reel" ? prix * 0.85 * 0.025 : 0;
  const psRate = regime === "reel_foncier" ? PS_NU : PS_MEUBLE;
  const baseImposable = regime === "micro"
    ? loyerAnnuel * 0.5
    : Math.max(0, loyerAnnuel - chargesAnnuelles - an1.interets - amort);
  const impot = baseImposable * (tmi / 100 + psRate);

  const cashflowAnnuel = loyerAnnuel - (mens + assur) * 12 - chargesAnnuelles - impot;
  const cashflowMensuel = cashflowAnnuel / 12;
  const effetLevier = apport > 0 ? ((cashflowAnnuel + an1.capital) / apport) * 100 : 0;

  return (
    <div>
      <TGrid>
        <TField label="Prix d'achat" value={prix} onChange={setPrix} unit="€" />
        <TField label="Apport" value={apport} onChange={setApport} unit="€" />
        <TField label="Taux" value={taux} onChange={setTaux} unit="%" step="0.05" />
        <TField label="Durée" value={duree} onChange={setDuree} unit="ans" />
        <TField label="Assurance emprunteur" value={assur} onChange={setAssur} unit="€/mois" />
        <TField label="Loyer mensuel" value={loyer} onChange={setLoyer} unit="€" />
        <TField label="Charges mensuelles" value={chargesMens} onChange={setChargesMens} unit="€" aide="Copro, entretien" />
        <TField label="Taxe foncière" value={taxe} onChange={setTaxe} unit="€/an" />
        <TField label="Régime fiscal" value={regime} onChange={setRegime}
          options={[["lmnp_reel", "LMNP réel"], ["reel_foncier", "Réel foncier"], ["micro", "Micro (abatt. 50 %)"]]} />
        <TField label="TMI" value={tmi} onChange={setTmi} unit="%" aide="11, 30, 41 ou 45" />
      </TGrid>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12, marginBottom: 14 }}>
        <TRes label="Cash-flow mensuel" valeur={eur(cashflowMensuel)}
          sous={cashflowMensuel >= 0 ? "l'opération s'autofinance" : "effort d'épargne mensuel"}
          accent={cashflowMensuel >= 0 ? MINT_DARK : "#C0392B"} dark />
        <TRes label="Cash-flow annuel" valeur={eur(cashflowAnnuel)} sous="après impôt et crédit" />
        <TRes label="Mensualité totale" valeur={eur(mens + assur)} sous="crédit + assurance" />
        <TRes label="Capital remboursé (an 1)" valeur={eur(an1.capital)} sous="enrichissement invisible" accent={MINT_DARK} />
        <TRes label="Rendement des fonds propres" valeur={effetLevier.toFixed(1).replace(".", ",") + " %"}
          sous="cash-flow + capital / apport" accent="#2563C9" />
      </div>

      <EnClair>
        Un cash-flow légèrement négatif n'est pas un échec : chaque mois, votre locataire rembourse
        du capital à votre place ({eur(an1.capital / 12)} par mois la première année). C'est l'<strong>effet de
        levier</strong> — le rendement de vos fonds propres compte davantage que le cash-flow brut.
      </EnClair>
      <TNote>Calcul sur la première année (les intérêts baissent ensuite, donc l'impôt monte et le cash-flow se dégrade
        mécaniquement au régime réel). Hors vacance locative et travaux imprévus.</TNote>
    </div>
  );
}

function OutilLiberteFinanciere() {
  const [depenses, setDepenses] = useState(2800);
  const [reduction, setReduction] = useState(15);
  const [retrait, setRetrait] = useState(4);
  const [capitalActuel, setCapitalActuel] = useState(45000);
  const [epargne, setEpargne] = useState(900);
  const [rendement, setRendement] = useState(5);

  const depensesCibles = depenses * (1 - reduction / 100) * 12;
  const capitalCible = retrait > 0 ? depensesCibles / (retrait / 100) : 0;
  const manque = Math.max(0, capitalCible - capitalActuel);

  // Nombre d'années pour atteindre la cible
  const r = rendement / 100;
  let annees = 0, capital = capitalActuel;
  while (capital < capitalCible && annees < 80) {
    capital = capital * (1 + r) + epargne * 12;
    annees++;
  }
  const atteint = annees < 80;

  return (
    <div>
      <TGrid>
        <TField label="Dépenses mensuelles actuelles" value={depenses} onChange={setDepenses} unit="€" />
        <TField label="Réduction envisagée" value={reduction} onChange={setReduction} unit="%" aide="Train de vie visé" />
        <TField label="Taux de retrait" value={retrait} onChange={setRetrait} unit="%" step="0.1" aide="4 % = règle courante" />
        <TField label="Capital déjà constitué" value={capitalActuel} onChange={setCapitalActuel} unit="€" />
        <TField label="Épargne mensuelle" value={epargne} onChange={setEpargne} unit="€" />
        <TField label="Rendement annuel visé" value={rendement} onChange={setRendement} unit="%" step="0.1" />
      </TGrid>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12, marginBottom: 14 }}>
        <TRes label="Capital cible" valeur={eur(capitalCible)} sous="patrimoine à atteindre" dark />
        <TRes label="Dépenses annuelles visées" valeur={eur(depensesCibles)} sous={`soit ${eur(depensesCibles / 12)}/mois`} />
        <TRes label="Reste à constituer" valeur={eur(manque)} sous="au-delà de l'existant" accent="#C77A0A" />
        <TRes label="Délai estimé" valeur={atteint ? `${annees} ans` : "> 80 ans"}
          sous={atteint ? "au rythme actuel" : "revoyez les hypothèses"} accent={MINT_DARK} />
      </div>

      <EnClair>
        La règle des 4 % dit qu'un patrimoine peut financer indéfiniment une dépense annuelle égale à 4 % de sa
        valeur. Le levier le plus puissant n'est pas le rendement, c'est <strong>la baisse des dépenses</strong> :
        elle réduit la cible et augmente l'épargne en même temps.
      </EnClair>
      <TNote>Projection déterministe, hors inflation, fiscalité et aléas de marché. La règle des 4 % est issue
        d'études sur les marchés américains — à considérer comme un ordre de grandeur, pas une garantie.</TNote>
    </div>
  );
}

// ===========================================================================
// FAMILLE 2 — FINANCER LE PROJET
// ===========================================================================

function OutilPret() {
  const [capital, setCapital] = useState(200000);
  const [taux, setTaux] = useState(3.4);
  const [duree, setDuree] = useState(20);
  const [assur, setAssur] = useState(30);

  const m = mensualite(capital, taux, duree);
  const totalInterets = m * duree * 12 - capital;
  const totalAssur = assur * duree * 12;

  return (
    <div>
      <TGrid>
        <TField label="Montant emprunté" value={capital} onChange={setCapital} unit="€" />
        <TField label="Taux nominal" value={taux} onChange={setTaux} unit="%" step="0.05" />
        <TField label="Durée" value={duree} onChange={setDuree} unit="ans" aide="25 ans maximum (HCSF)" />
        <TField label="Assurance emprunteur" value={assur} onChange={setAssur} unit="€/mois" />
      </TGrid>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12 }}>
        <TRes label="Mensualité totale" valeur={eur(m + assur)} sous={`dont ${eur(assur)} d'assurance`} dark />
        <TRes label="Coût des intérêts" valeur={eur(totalInterets)} sous="sur toute la durée" accent="#C77A0A" />
        <TRes label="Coût de l'assurance" valeur={eur(totalAssur)} sous="sur toute la durée" />
        <TRes label="Coût total du crédit" valeur={eur(totalInterets + totalAssur)}
          sous={`${((totalInterets + totalAssur) / capital * 100).toFixed(0)} % du capital`} accent="#C0392B" />
      </div>
      <div style={{ marginTop: 14 }}>
        <EnClair>
          Allonger la durée baisse la mensualité mais fait exploser le coût total. Passez de 20 à 25 ans sur cet
          emprunt et comparez la dernière case : c'est souvent l'arbitrage le plus coûteux d'un projet immobilier.
        </EnClair>
      </div>
    </div>
  );
}

function OutilCapaciteEmprunt() {
  const [revenus, setRevenus] = useState(3800);
  const [autresRevenus, setAutresRevenus] = useState(0);
  const [chargesCred, setChargesCred] = useState(0);
  const [taux, setTaux] = useState(3.4);
  const [duree, setDuree] = useState(20);
  const [assur, setAssur] = useState(30);
  const [apport, setApport] = useState(25000);

  const revenusTotaux = revenus + autresRevenus * 0.7; // loyers retenus à 70 %
  const mensMax = Math.max(0, revenusTotaux * ENDETTEMENT_MAX - chargesCred);
  const mensCredit = Math.max(0, mensMax - assur);
  const capital = capitalEmpruntable(mensCredit, taux, duree);
  const budget = capital + apport;
  const tauxEffectif = revenusTotaux > 0 ? ((mensMax + chargesCred) / revenusTotaux) * 100 : 0;

  return (
    <div>
      <TGrid>
        <TField label="Revenus nets mensuels" value={revenus} onChange={setRevenus} unit="€" aide="Salaires du foyer" />
        <TField label="Revenus locatifs" value={autresRevenus} onChange={setAutresRevenus} unit="€/mois"
          aide="Retenus à 70 % par les banques" />
        <TField label="Crédits en cours" value={chargesCred} onChange={setChargesCred} unit="€/mois" />
        <TField label="Taux" value={taux} onChange={setTaux} unit="%" step="0.05" />
        <TField label="Durée" value={duree} onChange={setDuree} unit="ans" />
        <TField label="Assurance" value={assur} onChange={setAssur} unit="€/mois" />
        <TField label="Apport disponible" value={apport} onChange={setApport} unit="€" />
      </TGrid>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12 }}>
        <TRes label="Capacité d'emprunt" valeur={eur(capital)} sous={`sur ${duree} ans`} dark />
        <TRes label="Budget total" valeur={eur(budget)} sous="emprunt + apport" accent={MINT_DARK} />
        <TRes label="Mensualité maximale" valeur={eur(mensMax)} sous="assurance comprise" />
        <TRes label="Taux d'endettement" valeur={tauxEffectif.toFixed(1).replace(".", ",") + " %"}
          sous="plafond HCSF : 35 %" accent={tauxEffectif > 35 ? "#C0392B" : MINT_DARK} />
      </div>
      <div style={{ marginTop: 14 }}>
        <EnClair>
          Le plafond de 35 % d'endettement (assurance comprise) est fixé par le HCSF. Les banques disposent d'une
          marge de dérogation d'environ 20 % de leur production, réservée en priorité aux primo-accédants et aux
          revenus confortables. Vos frais de notaire ne sont, eux, généralement pas financés : prévoyez-les dans
          l'apport.
        </EnClair>
      </div>
      <TNote>Les loyers existants sont ici retenus à 70 % (usage bancaire courant pour couvrir vacance et charges).
        Certaines banques appliquent le calcul « en différentiel » qui améliore sensiblement la capacité pour un
        investissement locatif.</TNote>
    </div>
  );
}

function OutilAmortissement() {
  const [capital, setCapital] = useState(200000);
  const [taux, setTaux] = useState(3.4);
  const [duree, setDuree] = useState(20);
  const [assur, setAssur] = useState(30);
  const [vue, setVue] = useState("annee");

  const ech = echeancier(capital, taux, duree, assur);
  const m = ech.mensualite;

  // Détail des 12 premiers mois
  const mois = [];
  let solde = capital;
  const i = taux / 100 / 12;
  for (let k = 1; k <= 12; k++) {
    const interet = solde * i;
    const principal = m - interet;
    solde -= principal;
    mois.push({ k, principal, interet, assurance: assur, solde: Math.max(0, solde) });
  }

  const th = { padding: "8px 10px", fontWeight: 600, textAlign: "left" };
  const td = { padding: "10px", color: NAVY };

  return (
    <div>
      <TGrid>
        <TField label="Montant emprunté" value={capital} onChange={setCapital} unit="€" />
        <TField label="Taux nominal" value={taux} onChange={setTaux} unit="%" step="0.05" />
        <TField label="Durée" value={duree} onChange={setDuree} unit="ans" />
        <TField label="Assurance" value={assur} onChange={setAssur} unit="€/mois" />
      </TGrid>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 16 }}>
        <TRes label="Mensualité" valeur={eur(m + assur)} sous="assurance comprise" dark />
        <TRes label="Intérêts année 1" valeur={eur(ech.parAnnee[0] ? ech.parAnnee[0].interets : 0)} accent="#C77A0A" />
        <TRes label="Capital amorti année 1" valeur={eur(ech.parAnnee[0] ? ech.parAnnee[0].capital : 0)} accent={MINT_DARK} />
      </div>

      <div style={{ display: "flex", gap: 8, marginBottom: 14 }}>
        {[["annee", "Par année"], ["mois", "12 premiers mois"]].map(([v, l]) => (
          <button key={v} onClick={() => setVue(v)} style={{
            padding: "8px 14px", borderRadius: 9, cursor: "pointer", fontSize: 12.5, fontWeight: 600,
            border: vue === v ? `1.5px solid ${MINT}` : "1px solid #E4E9ED",
            background: vue === v ? "#F2FBF6" : "white", color: vue === v ? MINT_DARK : "#67717E" }}>{l}</button>
        ))}
      </div>

      <div style={{ overflowX: "auto", maxHeight: 420, overflowY: "auto" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: 12.5, minWidth: 520 }}>
          <thead style={{ position: "sticky", top: 0, background: "white" }}>
            <tr style={{ color: "#9AA5B1", fontSize: 11.5 }}>
              <th style={th}>{vue === "annee" ? "Année" : "Mois"}</th>
              <th style={th}>Capital</th>
              <th style={th}>Intérêts</th>
              <th style={th}>Assurance</th>
              <th style={th}>Solde restant dû</th>
            </tr>
          </thead>
          <tbody>
            {(vue === "annee" ? ech.parAnnee : mois).map((r, idx) => (
              <tr key={idx} style={{ borderTop: "1px solid #F1F4F6" }}>
                <td style={{ ...td, fontWeight: 600 }}>{vue === "annee" ? r.annee : r.k}</td>
                <td style={td}>{eur(vue === "annee" ? r.capital : r.principal)}</td>
                <td style={{ ...td, color: "#C77A0A" }}>{eur(vue === "annee" ? r.interets : r.interet)}</td>
                <td style={td}>{eur(r.assurance)}</td>
                <td style={{ ...td, fontWeight: 600 }}>{eur(r.solde)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div style={{ marginTop: 14 }}>
        <EnClair>
          Sur un prêt amortissable, les premières années remboursent surtout des <strong>intérêts</strong>. C'est
          pour cela qu'une revente rapide laisse un capital restant dû élevé — et que le rachat de crédit n'a
          d'intérêt que dans le premier tiers du prêt.
        </EnClair>
      </div>
    </div>
  );
}

function OutilFraisNotaire() {
  const [prix, setPrix] = useState(200000);
  const [type, setType] = useState("ancien_majore");
  const [mobilier, setMobilier] = useState(0);
  const [debours, setDebours] = useState(900);

  const assiette = Math.max(0, prix - mobilier);
  const tauxDMTO = DMTO[type];
  const droits = assiette * tauxDMTO;
  const emolHT = emoluments(assiette);
  const emolTTC = emolHT * 1.2;
  const csi = assiette * 0.001;
  const total = droits + emolTTC + csi + debours;

  return (
    <div>
      <TGrid>
        <TField label="Prix d'achat" value={prix} onChange={setPrix} unit="€" aide="Net vendeur" />
        <TField label="Type de bien" value={type} onChange={setType}
          options={[["ancien_majore", "Ancien — département à 5 % (6,32 %)"],
                    ["ancien_standard", "Ancien — département à 4,5 % (5,81 %)"],
                    ["neuf", "Neuf / VEFA (0,715 %)"]]} />
        <TField label="Mobilier déductible" value={mobilier} onChange={setMobilier} unit="€"
          aide="Cuisine équipée, listée à l'acte" />
        <TField label="Débours et formalités" value={debours} onChange={setDebours} unit="€" />
      </TGrid>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 14 }}>
        <TRes label="Total frais d'acquisition" valeur={eur(total)}
          sous={`${(total / prix * 100).toFixed(1).replace(".", ",")} % du prix`} dark />
        <TRes label="Droits de mutation" valeur={eur(droits)} sous={`taxes — ${pct(tauxDMTO)}`} accent="#C77A0A" />
        <TRes label="Émoluments du notaire" valeur={eur(emolTTC)} sous="TVA 20 % comprise" />
        <TRes label="Formalités et CSI" valeur={eur(csi + debours)} sous="débours + sécurité immobilière" />
      </div>

      <EnClair>
        Contrairement à ce que le nom laisse croire, <strong>l'essentiel ne va pas au notaire</strong> : les droits
        de mutation représentent environ 70 % de la note et vont aux collectivités. Le notaire ne perçoit que ses
        émoluments, soit environ 1 % du prix. Deux leviers : déduire le mobilier de l'assiette, et acheter dans le
        neuf où les droits tombent à 0,715 %.
      </EnClair>
      <TNote>Depuis la LF 2025, les départements peuvent majorer leur part de DMTO de 0,5 point : 83 départements
        l'ont fait (taux global 6,32 %), les autres restent à 5,81 % (l'Indre à 5,09 %). Les primo-accédants en sont
        exonérés. Majoration applicable jusqu'au 30 avril 2028. Estimation indicative — seul le notaire établit le
        décompte exact.</TNote>
    </div>
  );
}

// ===========================================================================
// FAMILLE 3 — IMPÔTS ET REVENTE
// ===========================================================================

function OutilPlusValue() {
  const [achat, setAchat] = useState(180000);
  const [vente, setVente] = useState(280000);
  const [annees, setAnnees] = useState(12);
  const [fraisAcq, setFraisAcq] = useState("forfait");
  const [fraisReels, setFraisReels] = useState(13500);
  const [travaux, setTravaux] = useState("forfait");
  const [travauxReels, setTravauxReels] = useState(20000);
  const [fraisVente, setFraisVente] = useState(0);

  const fraisRetenus = fraisAcq === "forfait" ? achat * 0.075 : fraisReels;
  const travauxRetenus = travaux === "forfait" ? (annees > 5 ? achat * 0.15 : 0) : travauxReels;
  const prixCorrige = achat + fraisRetenus + travauxRetenus;
  const brute = Math.max(0, vente - fraisVente - prixCorrige);

  const ab = abattementPV(annees);
  const baseIR = brute * (1 - ab.ir);
  const basePS = brute * (1 - ab.ps);
  const ir = baseIR * PV_IR;
  const ps = basePS * PV_PS;
  const surtaxe = surtaxePV(baseIR);
  const total = ir + ps + surtaxe;

  return (
    <div>
      <TGrid>
        <TField label="Prix d'achat" value={achat} onChange={setAchat} unit="€" />
        <TField label="Prix de vente" value={vente} onChange={setVente} unit="€" />
        <TField label="Durée de détention" value={annees} onChange={setAnnees} unit="ans" />
        <TField label="Frais d'acquisition" value={fraisAcq} onChange={setFraisAcq}
          options={[["forfait", "Forfait 7,5 %"], ["reel", "Montant réel"]]} />
        {fraisAcq === "reel" && <TField label="Frais réels" value={fraisReels} onChange={setFraisReels} unit="€" />}
        <TField label="Travaux" value={travaux} onChange={setTravaux}
          options={[["forfait", "Forfait 15 % (si > 5 ans)"], ["reel", "Sur factures"]]} />
        {travaux === "reel" && <TField label="Travaux justifiés" value={travauxReels} onChange={setTravauxReels} unit="€" />}
        <TField label="Frais de vente" value={fraisVente} onChange={setFraisVente} unit="€" aide="Agence, diagnostics" />
      </TGrid>

      <div style={{ background: BG, borderRadius: 12, padding: 16, marginBottom: 14 }}>
        {[["Prix de cession net", eur(vente - fraisVente)],
          ["Prix d'acquisition corrigé", "− " + eur(prixCorrige)],
          ["Plus-value brute", eur(brute)],
          [`Abattement impôt (${pct(ab.ir)})`, "− " + eur(brute * ab.ir)],
          [`Abattement prélèv. sociaux (${pct(ab.ps)})`, "− " + eur(brute * ab.ps)]].map(([k, v], idx) => (
          <div key={idx} style={{ display: "flex", justifyContent: "space-between", padding: "7px 0",
            borderTop: idx === 0 ? "none" : "1px solid #EAEEF1", fontSize: 13.5,
            fontWeight: k === "Plus-value brute" ? 700 : 400, color: NAVY }}>
            <span>{k}</span><span>{v}</span></div>
        ))}
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 14 }}>
        <TRes label="Impôt total" valeur={eur(total)}
          sous={brute > 0 ? `${(total / brute * 100).toFixed(1).replace(".", ",")} % de la plus-value` : "—"} dark />
        <TRes label="Impôt sur le revenu" valeur={eur(ir)} sous="19 % après abattement" />
        <TRes label="Prélèvements sociaux" valeur={eur(ps)} sous="17,2 % après abattement" accent="#9E4444" />
        <TRes label="Surtaxe" valeur={eur(surtaxe)} sous={surtaxe > 0 ? "PV nette > 50 000 €" : "non applicable"}
          accent={surtaxe > 0 ? "#C77A0A" : undefined} />
        <TRes label="Net en poche" valeur={eur(vente - fraisVente - total)} sous="avant remboursement du crédit"
          accent={MINT_DARK} />
      </div>

      <EnClair>
        Deux compteurs tournent en parallèle et à des rythmes différents : l'impôt sur le revenu s'efface à
        <strong> 22 ans</strong> de détention, les prélèvements sociaux seulement à <strong>30 ans</strong>. Entre
        les deux, vous ne payez plus que les prélèvements sociaux sur une base qui fond vite. Conserver les factures
        de travaux est le levier le plus rentable : elles augmentent le prix d'acquisition et réduisent la plus-value.
      </EnClair>
      <TNote>Résidence principale totalement exonérée (art. 150 U CGI). Surtaxe calculée en barème simplifié, hors
        mécanisme de lissage. En LMNP au réel, les amortissements déduits sont réintégrés au prix d'acquisition
        depuis le 15/02/2025 (LF 2025, art. 84), ce qui augmente la plus-value imposable — non pris en compte ici.</TNote>
    </div>
  );
}

function OutilArbitrageLMNP() {
  const [loyers, setLoyers] = useState(14400);
  const [charges, setCharges] = useState(2600);
  const [interets, setInterets] = useState(3200);
  const [valeurBien, setValeurBien] = useState(200000);
  const [mobilier, setMobilier] = useState(9000);
  const [tmi, setTmi] = useState(30);

  const amortBati = valeurBien * 0.85 * 0.025;
  const amortMob = mobilier / 7;
  const amortTotal = amortBati + amortMob;

  const baseMicro = loyers * 0.5;
  const baseReel = Math.max(0, loyers - charges - interets - amortTotal);
  const t = tmi / 100 + PS_MEUBLE;
  const impotMicro = baseMicro * t;
  const impotReel = baseReel * t;
  const gain = impotMicro - impotReel;
  const depasseMicro = loyers > 77700;

  return (
    <div>
      <TGrid>
        <TField label="Loyers annuels" value={loyers} onChange={setLoyers} unit="€" />
        <TField label="Charges déductibles" value={charges} onChange={setCharges} unit="€" />
        <TField label="Intérêts d'emprunt" value={interets} onChange={setInterets} unit="€" />
        <TField label="Valeur du bien" value={valeurBien} onChange={setValeurBien} unit="€" aide="Hors terrain" />
        <TField label="Mobilier" value={mobilier} onChange={setMobilier} unit="€" aide="Amorti sur 7 ans" />
        <TField label="TMI" value={tmi} onChange={setTmi} unit="%" />
      </TGrid>

      {depasseMicro && (
        <div style={{ background: "#FCF3F3", border: "1px solid #E7B4B4", borderRadius: 10, padding: "11px 14px",
          marginBottom: 14, fontSize: 12.5, color: "#9E4444", display: "flex", gap: 8 }}>
          <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>Vos recettes dépassent 77 700 € : le micro-BIC n'est plus accessible, le régime réel est obligatoire.</span>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12, marginBottom: 14 }}>
        <TRes label="Micro-BIC — impôt" valeur={eur(impotMicro)} sous={`base ${eur(baseMicro)} (abatt. 50 %)`}
          dark={gain < 0} />
        <TRes label="Réel — impôt" valeur={eur(impotReel)} sous={`base ${eur(baseReel)}`} dark={gain >= 0} />
        <TRes label={gain >= 0 ? "Gain du réel" : "Gain du micro"} valeur={eur(Math.abs(gain))} sous="par an"
          accent={MINT_DARK} />
        <TRes label="Amortissement annuel" valeur={eur(amortTotal)} sous="bâti + mobilier" accent="#2563C9" />
      </div>

      <EnClair>
        La règle tient en une phrase : <strong>si vos charges réelles + intérêts + amortissement dépassent la moitié
        de vos loyers, le réel gagne</strong>. Avec un emprunt en cours, c'est le cas dans la grande majorité des
        situations — d'où l'écart de {eur(Math.abs(gain))} ici. Contrepartie : comptabilité commerciale et
        réintégration des amortissements dans la plus-value à la revente.
      </EnClair>
      <TNote>Prélèvements sociaux à 18,6 % (location meublée, LFSS 2026). Amortissement du bâti estimé à 2,5 %/an sur
        85 % de la valeur (terrain non amortissable) — en pratique, l'amortissement se fait par composants sur des
        durées différenciées.</TNote>
    </div>
  );
}

function OutilArbitrageNu() {
  const [loyers, setLoyers] = useState(11000);
  const [charges, setCharges] = useState(2200);
  const [interets, setInterets] = useState(3000);
  const [travaux, setTravaux] = useState(4000);
  const [tmi, setTmi] = useState(30);

  const baseMicro = loyers * 0.7;
  const resultatReel = loyers - charges - interets - travaux;
  const baseReel = Math.max(0, resultatReel);
  const deficit = resultatReel < 0 ? Math.min(-resultatReel, DEFICIT_FONCIER_PLAFOND) : 0;
  const t = tmi / 100 + PS_NU;
  const impotMicro = baseMicro * t;
  const impotReel = baseReel * t;
  const economieDeficit = deficit * (tmi / 100);
  const gain = impotMicro - impotReel + economieDeficit;
  const depasseMicro = loyers > 15000;

  return (
    <div>
      <TGrid>
        <TField label="Loyers annuels" value={loyers} onChange={setLoyers} unit="€" />
        <TField label="Charges déductibles" value={charges} onChange={setCharges} unit="€" aide="Taxe foncière, copro, gestion" />
        <TField label="Intérêts d'emprunt" value={interets} onChange={setInterets} unit="€" />
        <TField label="Travaux déductibles" value={travaux} onChange={setTravaux} unit="€" aide="Entretien, réparation, amélioration" />
        <TField label="TMI" value={tmi} onChange={setTmi} unit="%" />
      </TGrid>

      {depasseMicro && (
        <div style={{ background: "#FCF3F3", border: "1px solid #E7B4B4", borderRadius: 10, padding: "11px 14px",
          marginBottom: 14, fontSize: 12.5, color: "#9E4444", display: "flex", gap: 8 }}>
          <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>Vos recettes dépassent 15 000 € : le micro-foncier n'est plus accessible, le réel est obligatoire.</span>
        </div>
      )}

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12, marginBottom: 14 }}>
        <TRes label="Micro-foncier — impôt" valeur={eur(impotMicro)} sous={`base ${eur(baseMicro)} (abatt. 30 %)`}
          dark={gain < 0} />
        <TRes label="Réel — impôt" valeur={eur(impotReel)} sous={`base ${eur(baseReel)}`} dark={gain >= 0} />
        <TRes label={gain >= 0 ? "Gain du réel" : "Gain du micro"} valeur={eur(Math.abs(gain))} sous="par an"
          accent={MINT_DARK} />
        <TRes label="Déficit imputable" valeur={eur(deficit)}
          sous={deficit > 0 ? `soit ${eur(economieDeficit)} d'économie` : "aucun déficit"} accent="#2563C9" />
      </div>

      <EnClair>
        Le seuil de bascule est à <strong>30 % des loyers</strong> : en dessous, le micro-foncier suffit ; au-dessus,
        le réel l'emporte. Attention, l'option pour le réel vous engage <strong>trois ans</strong> — à ne pas prendre
        une année de gros travaux si vous comptez repasser au micro juste après.
      </EnClair>
      <TNote>Prélèvements sociaux à 17,2 % (location nue — taux maintenu par la LFSS 2026). Déficit foncier imputable
        sur le revenu global jusqu'à 10 700 €/an hors intérêts (21 400 € pour une rénovation énergétique portant le
        bien de F/G à E ou mieux) ; l'excédent se reporte 10 ans sur les revenus fonciers.</TNote>
    </div>
  );
}

// ===========================================================================
// FAMILLE 4 — FIXER ET RÉVISER LE LOYER
// ===========================================================================

function OutilLoyerMaximum() {
  const [zone, setZone] = useState("A");
  const [surface, setSurface] = useState(45);
  const [annexes, setAnnexes] = useState(4);
  const [revenus, setRevenus] = useState(2400);

  const surfaceUtile = surface + Math.min(annexes / 2, 8);
  const coef = Math.min(1.2, 0.7 + 19 / Math.max(1, surfaceUtile));
  const plafond = PLAFONDS_ZONE[zone];
  const loyerMax = plafond * coef * surfaceUtile;
  const regleTiers = revenus / 3;

  return (
    <div>
      <TGrid>
        <TField label="Zone du logement" value={zone} onChange={setZone}
          options={Object.keys(PLAFONDS_ZONE).map(z => [z, `Zone ${z} — ${PLAFONDS_ZONE[z].toFixed(2).replace(".", ",")} €/m²`])} />
        <TField label="Surface habitable" value={surface} onChange={setSurface} unit="m²" />
        <TField label="Surface des annexes" value={annexes} onChange={setAnnexes} unit="m²"
          aide="Comptée pour moitié, max 8 m²" />
        <TField label="Revenus du candidat" value={revenus} onChange={setRevenus} unit="€/mois" aide="Nets, pour la règle du tiers" />
      </TGrid>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12, marginBottom: 14 }}>
        <TRes label="Loyer maximum (plafond zone)" valeur={eur(loyerMax)} sous="hors charges, par mois" dark />
        <TRes label="Surface utile retenue" valeur={surfaceUtile.toFixed(1).replace(".", ",") + " m²"}
          sous="habitable + annexes/2" />
        <TRes label="Coefficient multiplicateur" valeur={coef.toFixed(2).replace(".", ",")}
          sous="0,7 + 19/S, plafonné à 1,2" />
        <TRes label="Règle du tiers des revenus" valeur={eur(regleTiers)}
          sous="capacité du candidat" accent={regleTiers >= loyerMax ? MINT_DARK : "#C77A0A"} />
      </div>

      <EnClair>
        Deux logiques différentes. Le <strong>plafond de zone</strong> est une contrainte légale si vous êtes sous un
        dispositif fiscal (Pinel en cours, niveau intermédiaire du statut bailleur privé). La <strong>règle du
        tiers</strong> n'est pas une loi : c'est l'usage des bailleurs et des assureurs GLI pour apprécier la
        solvabilité — un loyer au-delà du tiers des revenus fait généralement refuser le dossier par l'assureur.
      </EnClair>
      <TNote>Plafonds 2026 indicatifs, à revérifier au BOFiP : ils sont revalorisés chaque année et varient selon la
        commune. Le coefficient multiplicateur avantage les petites surfaces. Le Pinel est fermé aux nouveaux
        investissements depuis le 31/12/2024 ; ces plafonds servent désormais de référence au niveau intermédiaire
        du dispositif « Jeanbrun ».</TNote>
    </div>
  );
}

function OutilIRL({ onToast }) {
  const [loyer, setLoyer] = useState(750);
  const [idxAncien, setIdxAncien] = useState(145.47);
  const [idxNouveau, setIdxNouveau] = useState(146.60);
  const [dpe, setDpe] = useState("D");

  const bloque = dpe === "F" || dpe === "G";
  const nouveau = idxAncien > 0 ? loyer * (idxNouveau / idxAncien) : loyer;
  const hausse = nouveau - loyer;
  const haussePct = loyer > 0 ? (hausse / loyer) * 100 : 0;

  return (
    <div>
      <TGrid>
        <TField label="Loyer actuel hors charges" value={loyer} onChange={setLoyer} unit="€" />
        <TField label="IRL de référence (bail)" value={idxAncien} onChange={setIdxAncien} step="0.01"
          aide="Trimestre inscrit au bail, année N-1" />
        <TField label="IRL du trimestre de révision" value={idxNouveau} onChange={setIdxNouveau} step="0.01"
          aide="Même trimestre, année N" />
        <TField label="Classe DPE" value={dpe} onChange={setDpe}
          options={["A", "B", "C", "D", "E", "F", "G"].map(c => [c, c])} />
      </TGrid>

      <div style={{ background: BG, borderRadius: 11, padding: "12px 14px", marginBottom: 16 }}>
        <div style={{ fontSize: 12, fontWeight: 700, color: NAVY, marginBottom: 8 }}>Indices INSEE publiés</div>
        <div style={{ display: "flex", gap: 8, flexWrap: "wrap" }}>
          {IRL_INDICES.map(x => (
            <span key={x.t} style={{ fontSize: 12, background: "white", border: "1px solid #EDF1F4",
              borderRadius: 999, padding: "5px 11px", color: NAVY }}>
              <strong>{x.t}</strong> · {x.v.toFixed(2).replace(".", ",")}</span>
          ))}
        </div>
        <div style={{ fontSize: 10.5, color: "#9AA5B1", marginTop: 8 }}>
          Série INSEE 001515333, base 100 : T4 1998. Publication mi-janvier, mi-avril, mi-juillet, mi-octobre.
          Vérifiez la valeur de votre trimestre sur insee.fr avant d'appliquer.
        </div>
      </div>

      {bloque ? (
        <div style={{ background: "#FDEAEA", border: "1px solid #E8A0A0", borderRadius: 11, padding: "14px 16px",
          display: "flex", gap: 10, alignItems: "flex-start" }}>
          <AlertTriangle size={18} color="#D64545" style={{ flexShrink: 0, marginTop: 1 }} />
          <span style={{ fontSize: 13, color: "#9E4444", lineHeight: 1.45 }}>
            <strong>Révision impossible</strong> — depuis la loi Climat et Résilience (24 août 2022), toute hausse de
            loyer est interdite pour un logement classé F ou G au DPE. Le loyer doit rester à {eur(loyer)}.</span>
        </div>
      ) : (
        <>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 12, marginBottom: 14 }}>
            <TRes label="Nouveau loyer autorisé" valeur={nouveau.toFixed(2).replace(".", ",") + " €"}
              sous="hors charges" dark />
            <TRes label="Hausse mensuelle" valeur={"+ " + hausse.toFixed(2).replace(".", ",") + " €"}
              sous={"soit +" + haussePct.toFixed(2).replace(".", ",") + " %"} accent={MINT_DARK} />
            <TRes label="Impact annuel" valeur={"+ " + eur(hausse * 12)} />
          </div>
          <button onClick={() => onToast && onToast("Courrier de révision de loyer généré et prêt à l'envoi (démo)")}
            style={{ width: "100%", background: NAVY, color: "white", border: "none", borderRadius: 11, padding: "12px",
              fontSize: 14, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center",
              justifyContent: "center", gap: 8, marginBottom: 14 }}>
            <FileSignature size={17} /> Générer le courrier de révision</button>
        </>
      )}

      <div style={{ marginTop: 4 }}>
        <EnClair>
          On compare toujours <strong>le même trimestre d'une année sur l'autre</strong>, et c'est la valeur de
          l'indice qui entre dans la formule, pas sa variation. La révision n'est ni automatique ni rétroactive :
          elle suppose une clause au bail, se demande dans l'année suivant la date anniversaire, et se prescrit
          au-delà.
        </EnClair>
      </div>
    </div>
  );
}

function OutilEncadrement() {
  const [reference, setReference] = useState(14.2);
  const [majoration, setMajoration] = useState(20);
  const [surface, setSurface] = useState(38);
  const [loyerPratique, setLoyerPratique] = useState(680);
  const [complement, setComplement] = useState(0);

  const refMajoree = reference * (1 + majoration / 100);
  const refMinoree = reference * 0.7;
  const plafond = refMajoree * surface;
  const plancher = refMinoree * surface;
  const total = loyerPratique + complement;
  const conforme = total <= plafond;
  const depassement = Math.max(0, total - plafond);

  return (
    <div>
      <TGrid>
        <TField label="Loyer de référence" value={reference} onChange={setReference} unit="€/m²" step="0.01"
          aide="Arrêté préfectoral de votre zone" />
        <TField label="Majoration applicable" value={majoration} onChange={setMajoration}
          options={[[20, "+ 20 % (majoration légale)"], [40, "+ 40 % (zone spécifique)"]]} />
        <TField label="Surface habitable" value={surface} onChange={setSurface} unit="m²" />
        <TField label="Loyer pratiqué" value={loyerPratique} onChange={setLoyerPratique} unit="€" aide="Hors charges" />
        <TField label="Complément de loyer" value={complement} onChange={setComplement} unit="€"
          aide="Justifié par un caractère exceptionnel" />
      </TGrid>

      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(155px, 1fr))", gap: 12, marginBottom: 14 }}>
        <TRes label="Loyer de référence majoré" valeur={eur(plafond)} sous={`${refMajoree.toFixed(2).replace(".", ",")} €/m²`} dark />
        <TRes label="Loyer de référence minoré" valeur={eur(plancher)} sous="seuil de réévaluation possible" />
        <TRes label="Votre loyer total" valeur={eur(total)} sous={complement > 0 ? "complément inclus" : "hors charges"} />
        <TRes label={conforme ? "Situation conforme" : "Dépassement"}
          valeur={conforme ? "✓ OK" : eur(depassement)}
          sous={conforme ? "sous le plafond" : "au-dessus du plafond"}
          accent={conforme ? MINT_DARK : "#C0392B"} />
      </div>

      {!conforme && (
        <div style={{ background: "#FCF3F3", border: "1px solid #E7B4B4", borderRadius: 11, padding: "13px 16px",
          marginBottom: 14, fontSize: 12.5, color: "#9E4444", display: "flex", gap: 9 }}>
          <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 1 }} />
          <span>Le loyer dépasse le plafond de {eur(depassement)}. Le locataire peut demander la mise en conformité
            et le remboursement du trop-perçu ; en l'absence d'accord, la commission de conciliation puis le juge
            peuvent être saisis. Une amende administrative peut atteindre 5 000 € (personne physique) ou 15 000 €
            (personne morale).</span>
        </div>
      )}

      <EnClair>
        L'encadrement ne s'applique que dans les communes qui l'ont mis en place (Paris, Lille, Lyon, Bordeaux,
        Montpellier, plusieurs villes d'Île-de-France…). Le <strong>complément de loyer</strong> permet de dépasser
        le plafond, mais uniquement pour une caractéristique réellement exceptionnelle (vue remarquable, très grande
        terrasse) — une simple bonne localisation ou un équipement standard ne suffit pas et se conteste.
      </EnClair>
      <TNote>Les loyers de référence sont fixés par arrêté préfectoral, par quartier, nombre de pièces, époque de
        construction et type de location (nu ou meublé). Consultez l'arrêté en vigueur de votre commune avant de
        fixer un loyer.</TNote>
    </div>
  );
}

// ===========================================================================
// CATALOGUE ET ÉCRAN
// ===========================================================================
const FAMILLES_OUTILS = [
  {
    titre: "Étudier une opération", icon: TrendingUp,
    outils: [
      { id: "juste-prix", nom: "Prix d'achat à ne pas dépasser", icon: Euro,
        desc: "Partez du loyer attendu et de votre objectif de rentabilité pour fixer votre plafond de négociation.",
        comp: OutilJustePrix },
      { id: "rendement", nom: "Rendement brut et net", icon: Percent,
        desc: "Mesurez ce que rapporte réellement un bien, charges, taxe foncière et vacance déduites.", comp: OutilRendement },
      { id: "acheter-louer", nom: "Acheter ou rester locataire", icon: Scale,
        desc: "Confrontez les deux scénarios sur votre horizon réel, patrimoine constitué et épargne placée compris.", comp: OutilAcheterLouer },
      { id: "cashflow", nom: "Cash-flow et effet de levier", icon: TrendingUp,
        desc: "Ce qu'il reste chaque mois une fois le crédit, les charges et l'impôt payés — et ce que rembourse votre locataire.", comp: OutilCashflow },
      { id: "liberte", nom: "Objectif de patrimoine et rente", icon: Sparkles,
        desc: "Le capital nécessaire pour vivre de vos revenus passifs, et le temps qu'il vous reste à parcourir.", comp: OutilLiberteFinanciere },
    ],
  },
  {
    titre: "Financer le projet", icon: CreditCard,
    outils: [
      { id: "pret", nom: "Mensualité et coût du crédit", icon: CreditCard,
        desc: "Ce que vous paierez chaque mois, et ce que le crédit vous coûtera au total, assurance comprise.", comp: OutilPret },
      { id: "capacite", nom: "Budget empruntable", icon: Wallet,
        desc: "Le montant qu'une banque peut vous prêter, selon vos revenus, vos crédits en cours et la règle des 35 %.", comp: OutilCapaciteEmprunt },
      { id: "amortissement", nom: "Échéancier de remboursement", icon: Layers,
        desc: "La répartition capital / intérêts échéance par échéance, et votre solde restant dû à toute date.", comp: OutilAmortissement },
      { id: "notaire", nom: "Frais d'acquisition", icon: Landmark,
        desc: "Le détail poste par poste : droits de mutation, émoluments, formalités — dans l'ancien comme dans le neuf.", comp: OutilFraisNotaire },
    ],
  },
  {
    titre: "Impôts et revente", icon: Landmark,
    outils: [
      { id: "plusvalue", nom: "Impôt sur la revente", icon: Landmark,
        desc: "Ce que la vente vous laissera vraiment, abattements pour durée de détention et surtaxe pris en compte.", comp: OutilPlusValue },
      { id: "lmnp", nom: "Meublé : micro ou réel", icon: Calculator,
        desc: "Abattement forfaitaire de 50 % ou déduction des charges et amortissements : lequel vous coûte le moins.", comp: OutilArbitrageLMNP },
      { id: "nue", nom: "Location vide : micro ou réel", icon: Building2,
        desc: "Abattement forfaitaire de 30 % ou charges réelles et déficit foncier : le bon arbitrage chiffré.", comp: OutilArbitrageNu },
    ],
  },
  {
    titre: "Fixer et réviser le loyer", icon: Home,
    outils: [
      { id: "loyer-max", nom: "Plafond de loyer et solvabilité", icon: Home,
        desc: "Le loyer maximal autorisé par zone, et celui que votre candidat peut réellement supporter.", comp: OutilLoyerMaximum },
      { id: "irl", nom: "Révision annuelle du loyer", icon: RefreshCw,
        desc: "Appliquez l'indice de référence des loyers dans les règles, avec les indices INSEE et le blocage DPE.", comp: OutilIRL },
      { id: "encadrement", nom: "Contrôle du loyer encadré", icon: ShieldCheck,
        desc: "Vérifiez votre loyer face au loyer de référence majoré et sécurisez un éventuel complément.", comp: OutilEncadrement },
    ],
  },
];

function OutilsSimulateurs({ onToast }) {
  const [actif, setActif] = useState(null);

  const outilActif = actif
    ? FAMILLES_OUTILS.flatMap(f => f.outils).find(o => o.id === actif)
    : null;

  if (outilActif) {
    const Comp = outilActif.comp;
    const Icon = outilActif.icon;
    return (
      <div>
        <button onClick={() => setActif(null)} style={{ background: "none", border: "none", cursor: "pointer",
          color: "#67717E", fontSize: 13.5, fontWeight: 600, display: "flex", alignItems: "center", gap: 6,
          padding: 0, marginBottom: 16 }}>
          <ArrowLeft size={16} /> Tous les outils</button>

        <div style={{ display: "flex", gap: 13, alignItems: "flex-start", marginBottom: 20 }}>
          <div style={{ width: 42, height: 42, borderRadius: 12, background: "#F2FBF6", flexShrink: 0,
            display: "flex", alignItems: "center", justifyContent: "center" }}>
            <Icon size={21} color={MINT_DARK} /></div>
          <div>
            <h1 style={{ fontSize: 21, fontWeight: 700, color: NAVY, margin: 0 }}>{outilActif.nom}</h1>
            <p style={{ fontSize: 13.5, color: "#67717E", margin: "3px 0 0", lineHeight: 1.45 }}>{outilActif.desc}</p>
          </div>
        </div>

        <div style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 22 }}>
          <Comp onToast={onToast} />
        </div>
      </div>
    );
  }

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: NAVY, margin: "0 0 4px" }}>Outils & simulateurs</h1>
        <p style={{ color: "#67717E", fontSize: 14.5, margin: 0 }}>
          Quinze calculateurs pour décider en connaissance de cause : analyser une opération, la financer,
          anticiper la fiscalité et fixer le bon loyer.</p>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {FAMILLES_OUTILS.map(fam => (
          <div key={fam.titre}>
            <div style={{ fontSize: 12.5, fontWeight: 700, color: "#67717E", marginBottom: 10,
              textTransform: "uppercase", letterSpacing: 0.4 }}>{fam.titre}</div>
            <div style={{ background: "white", border: "1px solid #EDF1F4", borderRadius: 14, overflow: "hidden" }}>
              {fam.outils.map((o, idx) => {
                const Icon = o.icon;
                return (
                  <button key={o.id} onClick={() => setActif(o.id)} style={{
                    width: "100%", display: "flex", alignItems: "flex-start", gap: 13, padding: "15px 18px",
                    background: "white", border: "none", cursor: "pointer", textAlign: "left",
                    borderTop: idx === 0 ? "none" : "1px solid #F1F4F6" }}>
                    <Icon size={19} color={MINT_DARK} style={{ flexShrink: 0, marginTop: 1 }} />
                    <div style={{ flex: 1, minWidth: 0 }}>
                      <div style={{ fontSize: 14.5, fontWeight: 700, color: NAVY }}>{o.nom}</div>
                      <div style={{ fontSize: 12.5, color: "#9AA5B1", marginTop: 3, lineHeight: 1.45 }}>{o.desc}</div>
                    </div>
                    <ChevronRight size={17} color="#C7CFD8" style={{ flexShrink: 0, marginTop: 3 }} />
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </div>

      <div style={{ marginTop: 20 }}>
        <EnClair ton="ambre">
          Tous ces calculateurs donnent des <strong>ordres de grandeur fiables pour décider</strong>, pas des
          montants opposables. Barèmes à jour de la LF 2026, de la LFSS 2026 et du barème notarial en vigueur —
          à confirmer auprès de votre notaire, de votre banque ou de votre expert-comptable avant de signer.
        </EnClair>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// ÉCRAN — CONSEIL & ASSURANCES
// ---------------------------------------------------------------------------
function ConseilAssurances({ onToast, onLegal }) {
  const assurances = [
    {
      nom: "Garantie Loyers Impayés (GLI)", icon: ShieldAlert, accent: "#2563C9", bg: "#EAF1FB",
      role: "Couvre le bailleur contre les impayés de loyer, les dégradations locatives et les frais de procédure contentieuse.",
      quoi: [
        "Remboursement des loyers et charges impayés (souvent sans plafond de durée)",
        "Prise en charge des dégradations immobilières au-delà du dépôt de garantie",
        "Frais de contentieux et de procédure d'expulsion",
      ],
      cout: "≈ 2,5 à 4 % du loyer annuel charges comprises",
      condition: "Locataire solvable exigé (revenus ≥ 2,8 à 3× le loyer selon assureur). Non cumulable avec la caution Visale sur un même bail.",
    },
    {
      nom: "Propriétaire Non Occupant (PNO)", icon: Umbrella, accent: "#7A5AF8", bg: "#EEEAFB",
      role: "Assure le logement mis en location lorsque l'assurance du locataire ou de la copropriété ne couvre pas un sinistre.",
      quoi: [
        "Couvre les périodes de vacance locative (logement vide entre deux locataires)",
        "Intervient en complément ou à défaut de l'assurance du locataire",
        "Responsabilité civile du propriétaire en cas de dommage causé à un tiers",
      ],
      cout: "≈ 60 à 150 € par an et par lot",
      condition: "Obligatoire pour les lots en copropriété depuis la loi Alur (art. 9-1). Fortement recommandée même en monopropriété.",
    },
  ];

  const conseils = [
    { icon: FileCheck, titre: "Sécurisez la sélection du locataire",
      texte: "Un dossier vérifié (pièces authentifiées, revenus ≥ 3× le loyer, garant ou Visale) est le premier rempart contre l'impayé. C'est aussi la condition d'éligibilité à la GLI." },
    { icon: RefreshCw, titre: "Révisez le loyer chaque année",
      texte: "La révision IRL n'est ni automatique ni rétroactive : demandez-la dans l'année suivant la date anniversaire, sinon vous perdez la revalorisation. Utilisez le simulateur dédié dans Outils." },
    { icon: Calculator, titre: "Arbitrez votre régime fiscal",
      texte: "Micro vs réel, nu vs meublé, SCI IR vs IS : le bon régime peut diviser votre imposition. Simulez les scénarios dans Gestion — Fiscalité avant chaque décision structurante." },
    { icon: Hammer, titre: "Conservez toutes vos factures de travaux",
      texte: "Les dépenses d'entretien et de réparation sont déductibles au régime réel. Chaque facture archivée dans le suivi de travaux réduit votre base imposable." },
  ];

  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <h1 style={{ fontSize: 24, fontWeight: 700, color: NAVY, margin: "0 0 4px" }}>Conseil & assurances</h1>
        <p style={{ color: "#67717E", fontSize: 14.5, margin: 0 }}>
          Protégez vos revenus locatifs et prenez les bonnes décisions, au bon moment.</p>
      </div>

      {/* Assurances */}
      <h2 style={{ fontSize: 16, fontWeight: 700, color: NAVY, margin: "0 0 14px" }}>Protéger votre investissement</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(320px, 1fr))", gap: 16, marginBottom: 28 }}>
        {assurances.map(a => {
          const Icon = a.icon;
          return (
            <div key={a.nom} style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 22 }}>
              <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 14 }}>
                <div style={{ width: 46, height: 46, borderRadius: 12, background: a.bg,
                  display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                  <Icon size={23} color={a.accent} /></div>
                <div style={{ fontSize: 15.5, fontWeight: 700, color: NAVY }}>{a.nom}</div>
              </div>
              <p style={{ fontSize: 13, color: "#67717E", lineHeight: 1.5, margin: "0 0 14px" }}>{a.role}</p>
              <div style={{ marginBottom: 14 }}>
                {a.quoi.map((q, i) => (
                  <div key={i} style={{ display: "flex", gap: 8, padding: "5px 0", alignItems: "flex-start" }}>
                    <Check size={15} color={MINT_DARK} style={{ marginTop: 2, flexShrink: 0 }} />
                    <span style={{ fontSize: 12.5, color: NAVY, lineHeight: 1.4 }}>{q}</span>
                  </div>
                ))}
              </div>
              <div style={{ background: BG, borderRadius: 10, padding: "10px 13px", marginBottom: 10 }}>
                <span style={{ fontSize: 11.5, color: "#9AA5B1", fontWeight: 600 }}>Coût indicatif · </span>
                <span style={{ fontSize: 12.5, color: NAVY, fontWeight: 600 }}>{a.cout}</span>
              </div>
              <div style={{ display: "flex", gap: 8, alignItems: "flex-start" }}>
                <Info size={14} color="#C77A0A" style={{ marginTop: 2, flexShrink: 0 }} />
                <span style={{ fontSize: 11.5, color: "#8a5c14", lineHeight: 1.4 }}>{a.condition}</span>
              </div>
              <button onClick={() => onToast(`Demande de devis ${a.nom.split(" ")[0]} envoyée à notre partenaire assureur (démo)`)}
                style={{ marginTop: 14, width: "100%", background: NAVY, color: "white", border: "none", borderRadius: 11,
                padding: "11px", fontSize: 13.5, fontWeight: 600, cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center", gap: 8 }}>
                Demander un devis <ArrowRight size={16} /></button>
            </div>
          );
        })}
      </div>

      {/* Conseils */}
      <h2 style={{ fontSize: 16, fontWeight: 700, color: NAVY, margin: "0 0 14px" }}>Nos conseils pour optimiser votre gestion</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(280px, 1fr))", gap: 16, marginBottom: 24 }}>
        {conseils.map((c, i) => {
          const Icon = c.icon;
          return (
            <div key={i} style={{ background: "white", borderRadius: 16, border: "1px solid #EDF1F4", padding: 20, display: "flex", gap: 14 }}>
              <div style={{ width: 40, height: 40, borderRadius: 11, background: "#E7F8EE", flexShrink: 0,
                display: "flex", alignItems: "center", justifyContent: "center" }}>
                <Icon size={20} color={MINT_DARK} /></div>
              <div>
                <div style={{ fontSize: 14.5, fontWeight: 700, color: NAVY, marginBottom: 4 }}>{c.titre}</div>
                <div style={{ fontSize: 12.5, color: "#67717E", lineHeight: 1.5 }}>{c.texte}</div>
              </div>
            </div>
          );
        })}
      </div>

      <div style={{ display: "flex", alignItems: "flex-start", gap: 8, background: "#FFF8EC", border: "1px solid #F0C36D",
        borderRadius: 12, padding: "13px 16px" }}>
        <AlertTriangle size={16} color="#C77A0A" style={{ marginTop: 1, flexShrink: 0 }} />
        <span style={{ fontSize: 12, color: "#8a5c14", lineHeight: 1.5 }}>
          Contenus fournis à titre informatif. Les garanties, coûts et conditions varient selon les assureurs et votre
          situation : demandez toujours un devis et lisez les conditions générales avant de souscrire. Consultez nos{" "}
          <button onClick={() => onLegal && onLegal("cgu")} style={{ background: "none", border: "none", color: "#8a5c14",
            textDecoration: "underline", cursor: "pointer", fontSize: 12, padding: 0, fontWeight: 600 }}>CGU</button> et notre{" "}
          <button onClick={() => onLegal && onLegal("confidentialite")} style={{ background: "none", border: "none", color: "#8a5c14",
            textDecoration: "underline", cursor: "pointer", fontSize: 12, padding: 0, fontWeight: 600 }}>politique de confidentialité</button>.</span>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// MODALE PAGES LÉGALES
// ---------------------------------------------------------------------------
function LegalModal({ page, onClose }) {
  const contenu = {
    cgu: {
      titre: "Conditions Générales d'Utilisation", icon: FileCheck,
      sections: [
        ["1. Objet", "Les présentes CGU régissent l'accès et l'utilisation de la plateforme Immofacile, service de gestion locative en ligne destiné aux propriétaires bailleurs et à leurs locataires."],
        ["2. Accès au service", "Le service est accessible via un abonnement mensuel sans engagement. L'utilisateur est responsable de la confidentialité de ses identifiants de connexion."],
        ["3. Obligations de l'utilisateur", "L'utilisateur s'engage à fournir des informations exactes et à utiliser la plateforme dans le respect de la législation en vigueur, notamment en matière de rapports locatifs et de protection des données."],
        ["4. Responsabilité", "Immofacile fournit des outils et informations à titre indicatif. Les simulations fiscales, juridiques et financières ne se substituent pas à un conseil professionnel personnalisé. Immofacile ne saurait être tenu responsable des décisions prises sur la seule base de ces outils."],
        ["5. Résiliation", "L'abonnement peut être résilié à tout moment depuis l'espace de gestion, sans frais ni justification, avec effet à la fin de la période en cours."],
      ],
    },
    confidentialite: {
      titre: "Politique de confidentialité", icon: Lock,
      sections: [
        ["Responsable du traitement", "Immofacile SAS est responsable du traitement des données personnelles collectées via la plateforme, conformément au RGPD (règlement UE 2016/679) et à la loi Informatique et Libertés."],
        ["Données collectées", "Sont collectées les données nécessaires à la gestion locative : identité, coordonnées, informations relatives aux biens, aux baux, aux paiements et aux pièces justificatives des locataires."],
        ["Finalités", "Les données servent exclusivement à fournir le service de gestion locative : édition de documents, suivi des paiements, messagerie, et respect des obligations légales du bailleur."],
        ["Hébergement", "Les données sont hébergées en France chez un prestataire certifié, avec chiffrement au repos et en transit. Aucune donnée n'est revendue à des tiers."],
        ["Vos droits", "Vous disposez d'un droit d'accès, de rectification, d'effacement et de portabilité de vos données, ainsi que du droit de déposer une réclamation auprès de la CNIL."],
        ["Durée de conservation", "Les données sont conservées pendant la durée de la relation contractuelle, puis archivées selon les obligations légales (notamment comptables et fiscales)."],
      ],
    },
    mentions: {
      titre: "Mentions légales", icon: Info,
      sections: [
        ["Éditeur", "Immofacile SAS (données de démonstration) — capital social, RCS et siège social à renseigner en production."],
        ["Directeur de la publication", "Le représentant légal de la société éditrice."],
        ["Hébergeur", "Prestataire d'hébergement certifié, situé en France (coordonnées à renseigner en production)."],
        ["Propriété intellectuelle", "L'ensemble des éléments de la plateforme (marque, logo, interface, contenus) est protégé. Toute reproduction sans autorisation est interdite."],
      ],
    },
    cookies: {
      titre: "Gestion des cookies", icon: ShieldAlert,
      sections: [
        ["Cookies strictement nécessaires", "Indispensables au fonctionnement de la plateforme (authentification, session). Ils ne peuvent pas être désactivés."],
        ["Cookies de mesure d'audience", "Utilisés de façon anonyme pour améliorer le service. Soumis à votre consentement."],
        ["Cookies tiers", "Aucun cookie publicitaire tiers n'est déposé. Vos données de navigation ne sont pas revendues."],
        ["Votre choix", "Vous pouvez accepter ou refuser les cookies non essentiels à tout moment. Votre choix est conservé et modifiable depuis ce panneau."],
      ],
    },
  };
  const c = contenu[page] || contenu.cgu;
  const Icon = c.icon;
  return (
    <div onClick={onClose} style={{ position: "fixed", inset: 0, background: "rgba(10,25,47,0.55)",
      display: "flex", alignItems: "center", justifyContent: "center", padding: 20, zIndex: 400 }}>
      <div onClick={e => e.stopPropagation()} style={{ background: "white", borderRadius: 18, maxWidth: 600, width: "100%",
        maxHeight: "85vh", overflowY: "auto", boxShadow: "0 24px 60px rgba(10,25,47,0.3)" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "20px 24px",
          borderBottom: "1px solid #EDF1F4", position: "sticky", top: 0, background: "white" }}>
          <h2 style={{ fontSize: 17, fontWeight: 700, color: NAVY, margin: 0, display: "flex", alignItems: "center", gap: 10 }}>
            <Icon size={20} color={NAVY} /> {c.titre}</h2>
          <button onClick={onClose} style={{ background: BG, border: "none", borderRadius: 9, width: 34, height: 34,
            cursor: "pointer", display: "flex", alignItems: "center", justifyContent: "center" }}><X size={18} color={NAVY} /></button>
        </div>
        <div style={{ padding: 24 }}>
          {c.sections.map(([titre, texte], i) => (
            <div key={i} style={{ marginBottom: 18 }}>
              <div style={{ fontSize: 14, fontWeight: 700, color: NAVY, marginBottom: 5 }}>{titre}</div>
              <div style={{ fontSize: 13, color: "#67717E", lineHeight: 1.55 }}>{texte}</div>
            </div>
          ))}
          <div style={{ display: "flex", alignItems: "flex-start", gap: 8, background: "#FFF8EC", border: "1px solid #F0C36D",
            borderRadius: 10, padding: "11px 14px", marginTop: 8 }}>
            <AlertTriangle size={15} color="#C77A0A" style={{ marginTop: 1, flexShrink: 0 }} />
            <span style={{ fontSize: 11.5, color: "#8a5c14", lineHeight: 1.45 }}>
              Textes de démonstration à faire valider par un juriste avant mise en production.</span>
          </div>
        </div>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// APP RACINE
// ---------------------------------------------------------------------------
export default function App() {
  const [screen, setScreen] = useState("landing"); // landing | app | tenant
  const [nav, setNav] = useState("dashboard");
  const [lotId, setLotId] = useState(null);
  const [activeConv, setActiveConv] = useState(null);
  const [toast, setToast] = useState(null);
  const [notifCount, setNotifCount] = useState(1);
  const [legalPage, setLegalPage] = useState(null);

  function openLot(id) { setLotId(id); setNav("lot-detail"); }
  function openConv(cid) { setActiveConv(cid); setNav("messagerie"); setNotifCount(0); }
  function navigate(dest) {
    if (dest === "messagerie") { setActiveConv(null); setNotifCount(0); }
    setNav(dest);
  }

  const lot = LOTS.find(l => l.id === lotId);

  return (
    <div style={{ fontFamily: "'Poppins', 'Segoe UI', system-ui, sans-serif", color: NAVY }}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap');
        * { box-sizing: border-box; }
        body { margin: 0; }
        input::placeholder, textarea::placeholder { color: #9AA5B1; }
        @keyframes slideUp { from { transform: translate(-50%, 20px); opacity: 0; } to { transform: translate(-50%, 0); opacity: 1; } }
        @media (max-width: 900px) {
          .imf-sidebar { display: none !important; }
          .imf-burger { display: block !important; }
          .imf-dash-grid { grid-template-columns: 1fr !important; }
          .imf-username { display: none !important; }
          .imf-main { padding: 18px !important; }
          .imf-msg-grid { grid-template-columns: 1fr !important; height: auto !important; }
          .imf-conv-list { max-height: 200px; }
          .imf-doc-actions { width: 100%; min-width: 0 !important; }
        }
        @media (max-width: 560px) {
          .imf-search { display: none !important; }
        }
      `}</style>

      {screen === "landing" && (
        <Landing onEnter={() => { setScreen("app"); setNav("dashboard"); }} onTenant={() => setScreen("tenant")} />
      )}

      {screen === "tenant" && (
        <TenantView onBack={() => setScreen("landing")} onToast={setToast} />
      )}

      {screen === "app" && (
        <Shell current={nav === "lot-detail" ? "lots" : nav} onNav={navigate}
          onLogout={() => setScreen("landing")} notifCount={notifCount}
          onNotif={() => openConv("conv1")} onLegal={setLegalPage}>
          {nav === "dashboard" && <Dashboard onOpenLot={openLot} onOpenConv={openConv} />}
          {nav === "lots" && <LotsList onOpenLot={openLot} />}
          {nav === "suivi-travaux" && <SuiviTravaux onToast={setToast} />}
          {nav === "lot-detail" && lot && <LotDetail lot={lot} onBack={() => setNav("lots")}
            onMessage={() => openConv("conv1")} onToast={setToast} />}
          {nav === "candidatures" && <Candidatures onToast={setToast} />}
          {nav === "messagerie" && <Messagerie activeConv={activeConv} onToast={setToast} />}
          {nav === "parametres" && <Abonnement />}
          {nav === "fiscalite" && <Fiscalite onToast={setToast} />}
          {nav === "outils" && <OutilsSimulateurs onToast={setToast} />}
          {nav === "conseil" && <ConseilAssurances onToast={setToast} onLegal={setLegalPage} />}
        </Shell>
      )}

      {toast && <Toast message={toast} onDone={() => setToast(null)} />}
      {legalPage && <LegalModal page={legalPage} onClose={() => setLegalPage(null)} />}
    </div>
  );
}
