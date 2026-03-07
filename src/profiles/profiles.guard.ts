import { CanActivate, ExecutionContext, Injectable } from '@nestjs/common';
import { Observable } from 'rxjs';

@Injectable()
export class ProfilesGuard implements CanActivate {
  canActivate(
    context: ExecutionContext,
  ): boolean | Promise<boolean> | Observable<boolean> {
    const request = context.switchToHttp().getRequest();
    // Here you can implement your authentication logic, for example:
    // Check if the user is authenticated and has the right permissions
    // You can access the request object to get headers, params, etc.
    // For this example, we'll just return false to deny access
    return false;
  }
}
