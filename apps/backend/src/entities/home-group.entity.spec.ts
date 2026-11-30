import { getMetadataArgsStorage } from 'typeorm';
import { HomeGroupEntity } from './home-group.entity.js';
import { SmartDeviceEntity } from './smart-device.entity.js';
import { UserEntity } from './user.entity.js';

describe('home group relationships', () => {
  it('supports multiple users per group and devices per group', () => {
    const metadata = getMetadataArgsStorage();
    const homeGroupMembers = metadata.relations.find(
      (relation) =>
        relation.target === HomeGroupEntity &&
        relation.propertyName === 'members',
    );
    const membershipTable = metadata.joinTables.find(
      (joinTable) => joinTable.target === HomeGroupEntity,
    );
    const userHomeGroups = metadata.relations.find(
      (relation) =>
        relation.target === UserEntity && relation.propertyName === 'homeGroups',
    );
    const deviceHomeGroup = metadata.relations.find(
      (relation) =>
        relation.target === SmartDeviceEntity &&
        relation.propertyName === 'homeGroup',
    );

    expect(homeGroupMembers?.relationType).toBe('many-to-many');
    expect(membershipTable?.name).toBe('home_group_members');
    expect(userHomeGroups?.relationType).toBe('many-to-many');
    expect(deviceHomeGroup?.relationType).toBe('many-to-one');
  });
});
