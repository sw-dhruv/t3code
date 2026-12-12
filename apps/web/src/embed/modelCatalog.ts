import type { ServerProvider, ServerProviderModel } from "@t3tools/contracts";
import { Atom } from "effect/reactivity";

export type WorkbenchCostTier = 1 | 2 | 3 | 4;

export interface WorkbenchCatalogModel {
  readonly slug: string;
  readonly costTier?: WorkbenchCostTier;
}

export interface WorkbenchCatalogGroup {
  readonly label: string;
  readonly models: ReadonlyArray<WorkbenchCatalogModel>;
}

export interface WorkbenchModelCatalog {
  readonly instanceId: string;
  readonly defaultModel?: string;
  readonly groups: ReadonlyArray<WorkbenchCatalogGroup>;
}

export const modelCatalogsAtom = Atom.make<ReadonlyArray<WorkbenchModelCatalog>>([]).pipe(
  Atom.keepAlive,
  Atom.withLabel("embed-model-catalogs"),
);

const costTierKey = (instanceId: string, slug: string) => `${instanceId}\u0000${slug}`;

export const modelCostTiersAtom = Atom.make((get) => {
  const tiers = new Map<string, WorkbenchCostTier>();
  for (const catalog of get(modelCatalogsAtom)) {
    for (const group of catalog.groups) {
      for (const model of group.models) {
        if (model.costTier !== undefined) {
          tiers.set(costTierKey(catalog.instanceId, model.slug), model.costTier);
        }
      }
    }
  }
  return tiers;
}).pipe(Atom.withLabel("embed-model-cost-tiers"));

export function modelCostTier(
  tiers: ReadonlyMap<string, WorkbenchCostTier>,
  instanceId: string,
  slug: string,
): WorkbenchCostTier | undefined {
  return tiers.get(costTierKey(instanceId, slug));
}

function presentProvider(provider: ServerProvider, catalog: WorkbenchModelCatalog): ServerProvider {
  const offered = new Map(provider.models.map((model) => [model.slug, model]));
  const models: ServerProviderModel[] = [];
  for (const group of catalog.groups) {
    for (const entry of group.models) {
      const model = offered.get(entry.slug);
      if (model === undefined || model.isCustom) continue;
      const { isDefault: _isDefault, isLegacy: _isLegacy, ...rest } = model;
      models.push({
        ...rest,
        subProvider: group.label,
        ...(entry.slug === catalog.defaultModel ? { isDefault: true } : {}),
      });
    }
  }
  if (models.length === 0) return provider;
  return { ...provider, models: [...models, ...provider.models.filter((model) => model.isCustom)] };
}

const presented = new WeakMap<
  ReadonlyArray<WorkbenchModelCatalog>,
  WeakMap<ServerProvider, ServerProvider>
>();

export function presentCatalogProviders(
  get: Atom.AtomContext,
  providers: ReadonlyArray<ServerProvider>,
): ReadonlyArray<ServerProvider> {
  const catalogs = get(modelCatalogsAtom);
  if (catalogs.length === 0) return providers;
  let cache = presented.get(catalogs);
  if (cache === undefined) {
    cache = new WeakMap();
    presented.set(catalogs, cache);
  }
  let changed = false;
  const next = providers.map((provider) => {
    const catalog = catalogs.find((candidate) => candidate.instanceId === provider.instanceId);
    if (catalog === undefined) return provider;
    let result = cache.get(provider);
    if (result === undefined) {
      result = presentProvider(provider, catalog);
      cache.set(provider, result);
    }
    if (result !== provider) changed = true;
    return result;
  });
  return changed ? next : providers;
}
