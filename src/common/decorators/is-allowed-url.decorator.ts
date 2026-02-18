import { registerDecorator, ValidationOptions, ValidationArguments } from 'class-validator';
import { URL } from 'url';
import { AppErrorMessage } from '../constants/errors';

export function IsAllowedUrl(
  allowedHosts: string[],
  allowedProtocols: string[] = ['https'],
  validationOptions?: ValidationOptions,
) {
  return function (object: Object, propertyName: string) {
    registerDecorator({
      name: 'isAllowedUrl',
      target: object.constructor,
      propertyName,
      options: validationOptions,
      validator: {
        validate(value: string) {
          if (!value) return true;

          try {
            const url = new URL(value);

            return (
              allowedHosts.includes(url.hostname)
              && allowedProtocols.includes(url.protocol.replace(':', ''))
            );
          } catch {
            return false;
          }
        },
        defaultMessage(args: ValidationArguments) {
          return `${args.property} ${AppErrorMessage.ALLOWED_URL}`;
        },
      },
    });
  };
}
