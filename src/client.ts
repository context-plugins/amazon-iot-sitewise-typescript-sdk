import { buildAuthSchemes, type AuthSchemes } from "./auth-schemes.js";
import type { ClientOptions } from "./client-options.js";
import { buildCoreClientOptions } from "./core/client-options.js";
import { RawClient } from "./core/raw-client.js";
import * as host from "./core/runtime-environment.js";
import * as s from "./core/validation/index.js";
import { AccessPolicies } from "./resources/access-policies.js";
import { Actions } from "./resources/actions.js";
import { Applications } from "./resources/applications.js";
import { AssetModelInterfaceRelationship } from "./resources/asset-model-interface-relationship.js";
import { AssetModels } from "./resources/asset-models.js";
import { Assets } from "./resources/assets.js";
import { Cancel } from "./resources/cancel.js";
import { CompositeModels } from "./resources/composite-models.js";
import { ComputationModels } from "./resources/computation-models.js";
import { Configuration } from "./resources/configuration.js";
import { Dashboards } from "./resources/dashboards.js";
import { DataSegments } from "./resources/data-segments.js";
import { DatasetExportJobs } from "./resources/dataset-export-jobs.js";
import { Datasets } from "./resources/datasets.js";
import { EnrichmentJobs } from "./resources/enrichment-jobs.js";
import { Executions } from "./resources/executions.js";
import { Gateways } from "./resources/gateways.js";
import { Jobs } from "./resources/jobs.js";
import { Logging } from "./resources/logging.js";
import { Operations } from "./resources/operations.js";
import { Pipelines } from "./resources/pipelines.js";
import { Portals } from "./resources/portals.js";
import { Projects } from "./resources/projects.js";
import { Properties } from "./resources/properties.js";
import { Queries } from "./resources/queries.js";
import { Searches } from "./resources/searches.js";
import { Tags } from "./resources/tags.js";
import { Tasks } from "./resources/tasks.js";
import { TimeSeries } from "./resources/time-series.js";
import { Workspaces } from "./resources/workspaces.js";
import { buildServers, type Servers } from "./servers.js";

/**
 * Generated from AWS's published Smithy model for AWS IoT SiteWise. 5 operation(s).
 */
export class AmazonIotSitewiseClient {
  readonly #rawClient: RawClient;
  readonly #servers: Servers;
  readonly #auth: AuthSchemes;
  #accessPolicies?: AccessPolicies;
  #actions?: Actions;
  #applications?: Applications;
  #assetModelInterfaceRelationship?: AssetModelInterfaceRelationship;
  #assetModels?: AssetModels;
  #assets?: Assets;
  #cancel?: Cancel;
  #compositeModels?: CompositeModels;
  #computationModels?: ComputationModels;
  #configuration?: Configuration;
  #dashboards?: Dashboards;
  #dataSegments?: DataSegments;
  #datasetExportJobs?: DatasetExportJobs;
  #datasets?: Datasets;
  #enrichmentJobs?: EnrichmentJobs;
  #executions?: Executions;
  #gateways?: Gateways;
  #jobs?: Jobs;
  #logging?: Logging;
  #operations?: Operations;
  #pipelines?: Pipelines;
  #portals?: Portals;
  #projects?: Projects;
  #properties?: Properties;
  #queries?: Queries;
  #searches?: Searches;
  #tags?: Tags;
  #tasks?: Tasks;
  #timeSeries?: TimeSeries;
  #workspaces?: Workspaces;

  constructor(options: ClientOptions = {}) {
    this.#rawClient = new RawClient({
      ...buildCoreClientOptions(options, "AMAZON_IOT_SITEWISE_LOG"),
      defaultHeaders: [
        { name: "User-Agent", value: "AmazonIotSitewiseClient/0.1.0 TypeScript", schema: s.string() },
        { name: "X-APIMatic-Lang", value: "TypeScript", schema: s.string() },
        { name: "X-APIMatic-Package-Version", value: "0.1.0", schema: s.string() },
        { name: "X-APIMatic-Gen-Version", value: "4.0.0", schema: s.string() },
        { name: "X-APIMatic-OS", value: host.operatingSystem(), schema: s.optional(s.string()) },
        { name: "X-APIMatic-Runtime", value: host.runtimeDescription(), schema: s.optional(s.string()) },
      ],
      defaultQuery: [],
      defaultPathParams: [],
    });

    this.#servers = buildServers(options);

    this.#auth = buildAuthSchemes(options);
  }

  get accessPolicies(): AccessPolicies {
    return (this.#accessPolicies ??= new AccessPolicies(this.#rawClient, this.#servers, this.#auth));
  }

  get actions(): Actions {
    return (this.#actions ??= new Actions(this.#rawClient, this.#servers, this.#auth));
  }

  get applications(): Applications {
    return (this.#applications ??= new Applications(this.#rawClient, this.#servers, this.#auth));
  }

  get assetModelInterfaceRelationship(): AssetModelInterfaceRelationship {
    return (this.#assetModelInterfaceRelationship ??= new AssetModelInterfaceRelationship(
      this.#rawClient,
      this.#servers,
      this.#auth,
    ));
  }

  get assetModels(): AssetModels {
    return (this.#assetModels ??= new AssetModels(this.#rawClient, this.#servers, this.#auth));
  }

  get assets(): Assets {
    return (this.#assets ??= new Assets(this.#rawClient, this.#servers, this.#auth));
  }

  get cancel(): Cancel {
    return (this.#cancel ??= new Cancel(this.#rawClient, this.#servers, this.#auth));
  }

  get compositeModels(): CompositeModels {
    return (this.#compositeModels ??= new CompositeModels(this.#rawClient, this.#servers, this.#auth));
  }

  get computationModels(): ComputationModels {
    return (this.#computationModels ??= new ComputationModels(this.#rawClient, this.#servers, this.#auth));
  }

  get configuration(): Configuration {
    return (this.#configuration ??= new Configuration(this.#rawClient, this.#servers, this.#auth));
  }

  get dashboards(): Dashboards {
    return (this.#dashboards ??= new Dashboards(this.#rawClient, this.#servers, this.#auth));
  }

  get dataSegments(): DataSegments {
    return (this.#dataSegments ??= new DataSegments(this.#rawClient, this.#servers, this.#auth));
  }

  get datasetExportJobs(): DatasetExportJobs {
    return (this.#datasetExportJobs ??= new DatasetExportJobs(this.#rawClient, this.#servers, this.#auth));
  }

  get datasets(): Datasets {
    return (this.#datasets ??= new Datasets(this.#rawClient, this.#servers, this.#auth));
  }

  get enrichmentJobs(): EnrichmentJobs {
    return (this.#enrichmentJobs ??= new EnrichmentJobs(this.#rawClient, this.#servers, this.#auth));
  }

  get executions(): Executions {
    return (this.#executions ??= new Executions(this.#rawClient, this.#servers, this.#auth));
  }

  get gateways(): Gateways {
    return (this.#gateways ??= new Gateways(this.#rawClient, this.#servers, this.#auth));
  }

  get jobs(): Jobs {
    return (this.#jobs ??= new Jobs(this.#rawClient, this.#servers, this.#auth));
  }

  get logging(): Logging {
    return (this.#logging ??= new Logging(this.#rawClient, this.#servers, this.#auth));
  }

  get operations(): Operations {
    return (this.#operations ??= new Operations(this.#rawClient, this.#servers, this.#auth));
  }

  get pipelines(): Pipelines {
    return (this.#pipelines ??= new Pipelines(this.#rawClient, this.#servers, this.#auth));
  }

  get portals(): Portals {
    return (this.#portals ??= new Portals(this.#rawClient, this.#servers, this.#auth));
  }

  get projects(): Projects {
    return (this.#projects ??= new Projects(this.#rawClient, this.#servers, this.#auth));
  }

  get properties(): Properties {
    return (this.#properties ??= new Properties(this.#rawClient, this.#servers, this.#auth));
  }

  get queries(): Queries {
    return (this.#queries ??= new Queries(this.#rawClient, this.#servers, this.#auth));
  }

  get searches(): Searches {
    return (this.#searches ??= new Searches(this.#rawClient, this.#servers, this.#auth));
  }

  get tags(): Tags {
    return (this.#tags ??= new Tags(this.#rawClient, this.#servers, this.#auth));
  }

  get tasks(): Tasks {
    return (this.#tasks ??= new Tasks(this.#rawClient, this.#servers, this.#auth));
  }

  get timeSeries(): TimeSeries {
    return (this.#timeSeries ??= new TimeSeries(this.#rawClient, this.#servers, this.#auth));
  }

  get workspaces(): Workspaces {
    return (this.#workspaces ??= new Workspaces(this.#rawClient, this.#servers, this.#auth));
  }
}
