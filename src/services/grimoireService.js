import {
  addDoc,
  collection,
  doc,
  getDocs,
  limit,
  orderBy,
  query,
  serverTimestamp,
  updateDoc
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

export async function listGrimoires({ pageSize = 20 } = {}) {
  const q = query(
    collection(db, COLLECTION),
    orderBy("createdAt", "desc"),
    limit(pageSize)
  );

  const snapshot = await getDocs(q);

  return snapshot.docs.map((docSnap) => {
    const data = docSnap.data();
    return {
      id: docSnap.id,
      title: data.title ?? "",
      status: data.status ?? "ativo",
      createdAt: data.createdAt?.toDate?.() ?? null
    };
  });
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
