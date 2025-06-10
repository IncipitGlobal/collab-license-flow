
export interface PANDORAIPAsset {
  id: string;
  name: string;
  type: string;
  description: string;
}

export interface PANDORAAsset {
  id: string;
  type: 'photo' | 'video' | 'music' | 'character' | 'bundle';
  hash: string;
  certificateId: string;
  metadata: Record<string, any>;
  usageRights: string[];
  contributors: string[];
  technicalFormats: string[];
}

export interface PANDORALegacyAsset {
  id: string;
  name: string;
  replacementStatus: string;
  title?: string;
  type?: string;
  currentLocation?: string;
  originalId?: string;
  migrationNotes?: string;
}

export interface PANDORAAssetManagement {
  ipAssets?: PANDORAIPAsset[];
  assets?: PANDORAAsset[];
  legacyAssets?: PANDORALegacyAsset[];
  autoMigrationEnabled?: boolean;
  backupOriginals?: boolean;
}
