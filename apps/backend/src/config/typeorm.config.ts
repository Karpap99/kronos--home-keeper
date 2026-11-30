import { ConfigService } from '@nestjs/config';
import type { TypeOrmModuleOptions } from '@nestjs/typeorm';
import { SmartDeviceEntity } from '../entities/smart-device.entity.js';
import { UserEntity } from '../entities/user.entity.js';

export function createTypeOrmOptions(
  config: ConfigService,
): TypeOrmModuleOptions {
  return {
    type: 'postgres',
    host: config.get<string>('DB_HOST', 'localhost'),
    port: config.get<number>('DB_PORT', 5432),
    username: config.get<string>('DB_USERNAME', 'kronos'),
    password: config.get<string>('DB_PASSWORD', 'kronos'),
    database: config.get<string>('DB_NAME', 'kronos'),
    entities: [UserEntity, SmartDeviceEntity],
    synchronize: config.get<string>('NODE_ENV') !== 'production',
  };
}
