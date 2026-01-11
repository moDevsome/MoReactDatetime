import type { AvailableTranslations } from './available-translations';
import type { MoReactDatetimeTranslations } from './models/mo-react-datetime-translations.model';

const frFR: MoReactDatetimeTranslations = {
  sunday: 'dimanche',
  monday: 'lundi',
  tuesday: 'mardi',
  wednesday: 'mercredi',
  thursday: 'jeudi',
  friday: 'vendredi',
  saturday: 'samedi',
  january: 'janvier',
  february: 'fevrier',
  march: 'mars',
  april: 'avril',
  may: 'mai',
  june: 'juin',
  july: 'juillet',
  august: 'aout',
  september: 'septembre',
  october: 'octobre',
  november: 'novembre',
  december: 'decembre',
};

const enGB: MoReactDatetimeTranslations = {
  sunday: 'sunday',
  monday: 'monday',
  tuesday: 'tuesday',
  wednesday: 'wednesday',
  thursday: 'thursday',
  friday: 'friday',
  saturday: 'saturday',
  january: 'january',
  february: 'february',
  march: 'march',
  april: 'april',
  may: 'may',
  june: 'june',
  july: 'july',
  august: 'august',
  september: 'september',
  october: 'october',
  november: 'november',
  december: 'december',
};

export const baseTranslations: Map<
  AvailableTranslations,
  MoReactDatetimeTranslations
> = new Map([
  ['fr-FR', frFR],
  ['fr-CA', frFR],
  ['fr', frFR],
  ['en', enGB],
  ['en-US', enGB],
  ['en-GB', enGB],
]);
