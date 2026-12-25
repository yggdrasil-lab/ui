import type { Meta, StoryObj } from '@storybook/react';
import React from 'react';
import { IosInstallBanner } from './IosInstallBanner';

const meta: Meta<typeof IosInstallBanner> = {
  title: 'Patterns/IosInstallBanner',
  component: IosInstallBanner,
};

export default meta;
type Story = StoryObj<typeof IosInstallBanner>;

export const Default: Story = {
  render: () => (
    <div className="p-6 bg-background max-w-lg min-h-[160px]">
      <IosInstallBanner
        appName="Yggdrasil"
        storageKey="storybook:ios-install-default"
        forceVisible
      />
    </div>
  ),
};

export const OdysseusCopy: Story = {
  render: () => (
    <div className="p-6 bg-background max-w-lg min-h-[160px]">
      <IosInstallBanner
        appName="Odysseus"
        storageKey="storybook:ios-install-odysseus"
        description="Tap Share then Add to Home Screen so iOS keeps your saved offline trips, PDFs, and MapPacks beyond 7 days."
        forceVisible
      />
    </div>
  ),
};

export const KratosCopy: Story = {
  render: () => (
    <div className="p-6 bg-background max-w-lg min-h-[160px]">
      <IosInstallBanner
        appName="Kratos"
        storageKey="storybook:ios-install-kratos"
        title="Keep Kratos ready at the gym"
        description="Tap Share then Add to Home Screen for full-screen logging and reliable session persistence."
        forceVisible
      />
    </div>
  ),
};

export const PersistenceDemo: Story = {
  render: () => (
    <div className="p-6 bg-background max-w-lg min-h-[160px]">
      <IosInstallBanner
        appName="Yggdrasil"
        storageKey="storybook:ios-install-persist"
      />
    </div>
  ),
};
