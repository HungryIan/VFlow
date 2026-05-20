import { Injectable } from '@angular/core';

export interface TutorialStep {
  id: number;
  title: string;
  description: string;
  icon?: string;
}

export interface Tutorial {
  id: number;
  title: string;
  subtitle: string;
  icon: string;
  steps: TutorialStep[];
  progressPercentage?: number;
}

@Injectable({
  providedIn: 'root',
})
export class TutorialsService {
  private tutorials: Tutorial[] = [
    {
      id: 1,
      title: 'Importing Assets',
      subtitle: 'Learn how to import and organize your assets',
      icon: 'download-outline',
      progressPercentage: 75,
      steps: [
        {
          id: 1,
          title: 'Access Asset Library',
          description: 'Navigate to the Assets section and click "Import New"',
          icon: 'grid-outline',
        },
        {
          id: 2,
          title: 'Select Files',
          description: 'Choose your LUTs, presets, or sound files from your device',
          icon: 'document-outline',
        },
        {
          id: 3,
          title: 'Add Metadata',
          description: 'Name your asset and assign it to a category (Presets, LUTs, SFX)',
          icon: 'create-outline',
        },
        {
          id: 4,
          title: 'Save & Organize',
          description: 'Save to library and add tags for easy discovery',
          icon: 'folder-outline',
        },
      ],
    },
    {
      id: 2,
      title: 'Node Mapping',
      subtitle: 'Master the node editor workflow',
      icon: 'git-network-outline',
      progressPercentage: 50,
      steps: [
        {
          id: 1,
          title: 'Open Node Editor',
          description: 'Select an asset and click "Edit" to open the node editor',
          icon: 'settings-outline',
        },
        {
          id: 2,
          title: 'Add Nodes',
          description: 'Right-click to add new nodes from the library',
          icon: 'add-circle-outline',
        },
        {
          id: 3,
          title: 'Connect Nodes',
          description: 'Drag outputs to inputs to create node connections',
          icon: 'link-outline',
        },
        {
          id: 4,
          title: 'Adjust Parameters',
          description: 'Click nodes to modify their settings and values',
          icon: 'sliders-outline',
        },
        {
          id: 5,
          title: 'Preview Output',
          description: 'Use the preview window to see real-time changes',
          icon: 'eye-outline',
        },
      ],
    },
    {
      id: 3,
      title: 'Adjusting Effects',
      subtitle: 'Fine-tune effects and parameters',
      icon: 'magnet-outline',
      progressPercentage: 25,
      steps: [
        {
          id: 1,
          title: 'Select Effect Node',
          description: 'Click on an effect node in the editor',
          icon: 'radio-button-on-outline',
        },
        {
          id: 2,
          title: 'Open Inspector Panel',
          description: 'The right panel shows all adjustable parameters',
          icon: 'list-outline',
        },
        {
          id: 3,
          title: 'Adjust Values',
          description: 'Drag sliders or type values to modify the effect',
          icon: 'arrow-forward-outline',
        },
        {
          id: 4,
          title: 'Apply Keyframes',
          description: 'Optional: Add keyframes for animated effects',
          icon: 'film-outline',
        },
        {
          id: 5,
          title: 'Save Preset',
          description: 'Save your effect configuration as a preset for reuse',
          icon: 'bookmark-outline',
        },
      ],
    },
    {
      id: 4,
      title: 'Role Mapping Basics',
      subtitle: 'Understand role-based permissions and sharing',
      icon: 'shield-checkmark-outline',
      progressPercentage: 100,
      steps: [
        {
          id: 1,
          title: 'Create Project',
          description: 'Start a new project or open an existing one',
          icon: 'document-outline',
        },
        {
          id: 2,
          title: 'Invite Collaborators',
          description: 'Add team members and assign roles (Editor, Viewer, Contributor)',
          icon: 'people-outline',
        },
        {
          id: 3,
          title: 'Set Permissions',
          description: 'Define what each role can do (edit, view, download, delete)',
          icon: 'lock-closed-outline',
        },
        {
          id: 4,
          title: 'Manage Access',
          description: 'Revoke or upgrade access levels at any time',
          icon: 'person-remove-outline',
        },
      ],
    },
  ];

  getTutorials(): Tutorial[] {
    return this.tutorials;
  }

  getTutorialById(id: number): Tutorial | undefined {
    return this.tutorials.find((t) => t.id === id);
  }
}
