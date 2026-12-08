import { ErrorCode } from '@quisido/authn-shared';
import { isRecord } from 'fmrs';
import type AuthnFetchHandler from '../authn-fetch-handler.js';
import { MetricName } from '../constants/metric-name.js';
import FatalError from '../utils/fatal-error.js';

export default function getOAuthUserId(this: AuthnFetchHandler): number | null {
  const { results } = { results: [] }; // ... already migrated

  // Non-existent user
  const [firstResult] = results;
  if (!isRecord(firstResult)) {
    return null;
  }

  // Malformed database row
  const { userId } = firstResult;
  if (typeof userId !== 'number') {
    this.emitPublicMetric(MetricName.InvalidOAuthUserId);
    this.emitPrivateMetric(MetricName.InvalidOAuthUserId, {
      value: JSON.stringify(firstResult),
    });

    throw new FatalError(ErrorCode.InvalidOAuthUserId);
  }

  // Existent user
  this.emitPrivateMetric(MetricName.AuthenticationRead, { userId });
  this.emitPublicMetric(MetricName.AuthenticationRead);
  return userId;
}
