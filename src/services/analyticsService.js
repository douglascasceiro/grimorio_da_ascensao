import { collection, onSnapshot } from "firebase/firestore";
import { db } from "../config/firebase";

const COLLECTION = "grimoires";

export function subscribeToGrimoireSummary({ onData, onError } = {}) {
  return onSnapshot(
    collection(db, COLLECTION),
    (snapshot) => {
      const items = snapshot.docs.map((docSnap) => docSnap.data());
      const total = items.length;
      const active = items.filter((item) => item.status === "ativo").length;
      const archived = items.filter((item) => item.status === "arquivado").length;

      onData?.({ total, active, archived });
    },
    (err) => {
      onError?.(err);
    }
  );
}
