import { useEffect, useState } from "react";
import { collection, onSnapshot, query, orderBy } from "firebase/firestore";
import { db } from "./Configfirebase";

// Custom hook to subscribe to realtime medicine data from Firestore
export const useMedicines = () => {
  const [medicines, setMedicines] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    try {
      const colRef = collection(db, "medicine");
      const q = query(colRef, orderBy("time"));

      const unsubscribe = onSnapshot(
        q,
        (snapshot) => {
          const docs = snapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
          setMedicines(docs);
          setLoading(false);
        },
        (err) => {
          console.error("Failed to subscribe to medicines", err);
          setError(err);
          setLoading(false);
        }
      );

      return () => unsubscribe();
    } catch (err) {
      console.error("Error setting up medicines subscription", err);
      setError(err);
      setLoading(false);
    }
  }, []);

  return { medicines, loading, error };
};
