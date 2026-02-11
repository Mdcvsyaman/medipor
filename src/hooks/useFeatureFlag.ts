import { useTenant } from '../context/TenantContext'

export function useFeatureFlag(flag: keyof ReturnType<typeof useTenant>['features']) {
  const tenant = useTenant()
  return tenant.features[flag]
}
