import {
  addDoc,
  collection,
  doc,
  limit,
  onSnapshot,
  orderBy,
  query,
  serverTimestamp,
  updateDoc,
  where
} from "firebase/firestore";
import { db } from "../config/firebase";

const COLLECTION = "grimoires";
const TITLE_MAX = 60;

function normalizeTitle(raw) {
  return raw.trim().replace(/\s+/g, " ");
}

function validateTitle(title) {
  if (!title) {
    throw new Error("Titulo obrigatorio.");
  }
  if (title.length > TITLE_MAX) {
    throw new Error(`Titulo deve ter ate ${TITLE_MAX} caracteres.`);
  }
}

export function subscribeToGrimoires({
  pageSize = 20,
  status = "todos",
  onData,
  onError
} = {}) {
  const clauses = [
    collection(db, COLLECTION),
    orderBy("createdAt", "desc"),
    limit(pageSize)
  ];

  if (status !== "todos") {
    clauses.push(where("status", "==", status));
  }

  const q = query(...clauses);

  return onSnapshot(
    q,
    (snapshot) => {
      const data = snapshot.docs.map((docSnap) => {
        const docData = docSnap.data();
        return {
          id: docSnap.id,
          title: docData.title ?? "",
          status: docData.status ?? "ativo",
          createdAt: docData.createdAt?.toDate?.() ?? null
        };
      });
      onData?.(data);
    },
    (err) => {
      onError?.(err);
    }
  );
}

export async function createGrimoire({ title }) {
  const cleaned = normalizeTitle(title ?? "");
  validateTitle(cleaned);

  const payload = {
    title: cleaned,
    status: "ativo",
    createdAt: serverTimestamp()
  };

  const docRef = await addDoc(collection(db, COLLECTION), payload);

  return {
    id: docRef.id,
    ...payload
  };
}

export async function toggleGrimoireStatus(id, currentStatus) {
  const nextStatus = currentStatus === "ativo" ? "arquivado" : "ativo";

  await updateDoc(doc(db, COLLECTION, id), {
    status: nextStatus,
    updatedAt: serverTimestamp()
  });

  return nextStatus;
}
