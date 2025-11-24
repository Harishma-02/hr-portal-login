import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { AuthModule } from './modules/auth/auth.module';
import { UsersModule } from './modules/users/users.module';
import { OtpModule } from './modules/otp/otp.module';
import { SystemSettingsModule } from './modules/system-settings/system-settings.module';
import { AuditLogModule } from './modules/audit-log/audit-log.module';
import { OnboardingModule } from './modules/onboarding/onboarding.module';
import { PrismaService } from '../../login/prisma/prisma.service';

@Module({
  imports: [AuthModule],
  providers: [PrismaService],
})
export class AppModule {}
