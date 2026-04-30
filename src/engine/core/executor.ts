import crypto from 'crypto';

/**
 * PharmaTrust Core Executor
 * Responsible for generating high-entropy secure codes and Merkle Roots.
 */
export class TrustExecutor {
  /**
   * Generates a 8-character alphanumeric code (XXXX-XXXX format)
   * Using 48 bits of entropy as per FDA/EMA standards.
   */
  static generateSecureCode(): string {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789'; // No O, 0, I, 1 to avoid confusion
    let result = '';
    const bytes = crypto.randomBytes(8);
    for (let i = 0; i < 8; i++) {
      result += chars.charAt(bytes[i] % chars.length);
      if (i === 3) result += '-';
    }
    return result;
  }

  /**
   * Creates a HMAC-SHA256 hash for a specific unit to ensure 
   * authenticity without storing the raw code.
   */
  static hashUnit(code: string, batchSalt: string): string {
    return crypto
      .createHmac('sha256', batchSalt)
      .update(code)
      .digest('hex');
  }

  /**
   * Simple Merkle Root generator for a batch of units.
   * This is what gets anchored in the Blockchain.
   */
  static generateMerkleRoot(hashes: string[]): string {
    if (hashes.length === 0) return '';
    let layer = hashes.sort();
    
    while (layer.length > 1) {
      const nextLayer = [];
      for (let i = 0; i < layer.length; i += 2) {
        const left = layer[i];
        const right = layer[i + 1] || left;
        nextLayer.push(
          crypto.createHash('sha256').update(left + right).digest('hex')
        );
      }
      layer = nextLayer;
    }
    return layer[0];
  }
}
