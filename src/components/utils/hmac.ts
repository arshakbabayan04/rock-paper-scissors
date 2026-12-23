const toHex = (bytes: Uint8Array): string => {
  return Array.from(bytes)
    .map((byte) => byte.toString(16).padStart(2, "0"))
    .join("");
};

const fromHex = (hex: string): Uint8Array => {
  return new Uint8Array(
    hex.match(/.{2}/g)!.map((byte) => parseInt(byte, 16))
  );
};

export const generateSecret = (): string => {
  return toHex(crypto.getRandomValues(new Uint8Array(32)));
};

export const createHmac = async (
  secret: string,
  moveId: string
): Promise<string> => {
  const key = await crypto.subtle.importKey(
    "raw",
    Uint8Array.from(fromHex(secret)),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"]
  );

  const signature = await crypto.subtle.sign(
    "HMAC",
    key,
    Uint8Array.from(new TextEncoder().encode(moveId)),
  );

  return toHex(new Uint8Array(signature));
};

export const verifyHmac = async (
  secret: string,
  moveId: string,
  originalHmac: string
): Promise<boolean> => {
  const newHmac = await createHmac(secret, moveId);

  return newHmac === originalHmac;
};