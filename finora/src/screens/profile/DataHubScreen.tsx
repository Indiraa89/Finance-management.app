import React from 'react';
import { Database, Download, Trash2, Upload } from 'lucide-react-native';
import Hub from '../../components/Hub';

export default function DataHubScreen() {
  return (
    <Hub
      title="Data & Backup"
      intro="Your data lives only on this device. Export a backup to keep a copy or move it elsewhere."
      groups={[
        { items: [
          { icon: Download, label: 'Export Data', route: 'ExportData' },
          { icon: Upload, label: 'Import Data', route: 'ImportData' },
          { icon: Database, label: 'Storage Info', route: 'StorageInfo' },
          { icon: Trash2, label: 'Clear Data', route: 'ClearData' },
        ] },
      ]}
    />
  );
}
