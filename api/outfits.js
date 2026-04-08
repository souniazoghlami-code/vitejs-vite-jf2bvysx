export default async function handler(req, res) {
    return res.status(200).json({
      outfits: [
        {
          style: "Test Look",
          reason: "Das ist nur ein Test, damit alles funktioniert.",
          note: "Wenn du das siehst, läuft dein Backend.",
          pieces: ["Test Teil 1", "Test Teil 2"]
        }
      ]
    });
  }