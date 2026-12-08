# Reference

> Source: [AmazonIotSitewiseClient](src/client.ts)

## AccessPolicies

> Source: [AccessPolicies](src/resources/access-policies.ts)

<details>
<summary><code>createAccessPolicy(request?: AccessPolicies.CreateAccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;CreateAccessPolicyResponse, AccessPolicies.CreateAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Creates an access policy that grants the specified identity (IAM Identity Center user, IAM Identity Center group, or IAM user) access to the specified IoT SiteWise Monitor portal or project resource. Support for access policies that use an SSO Group as the identity is not supported at this time.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicies.createAccessPolicy();
  // TODO: Handle 'response' of type CreateAccessPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicies.CreateAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicies.createAccessPolicy().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAccessPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AccessPoliciesRequest](src/models/access-policies-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicies.createAccessPolicy(request)`

- **OnSuccess**: <code>[CreateAccessPolicyResponse](src/models/create-access-policy-response.ts)</code>
- **OnError**: throws <code>[AccessPolicies.CreateAccessPolicyError](src/resources/access-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicies.createAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAccessPolicyResponse, AccessPolicies.CreateAccessPolicyError&gt;</code>, with `result.value` of type <code>[CreateAccessPolicyResponse](src/models/create-access-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAccessPolicy(request: AccessPolicies.DeleteAccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AccessPolicies.DeleteAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an access policy that grants the specified identity access to the specified IoT SiteWise Monitor resource. You can use this operation to revoke access to an IoT SiteWise Monitor resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicies.deleteAccessPolicy({ accessPolicyId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicies.DeleteAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicies
  .deleteAccessPolicy({ accessPolicyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accessPolicyId</code> | <code>string</code> | The ID of the access policy to be deleted. |
| <code>clientToken?</code> | <code>string</code> | A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicies.deleteAccessPolicy(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AccessPolicies.DeleteAccessPolicyError](src/resources/access-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicies.deleteAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AccessPolicies.DeleteAccessPolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAccessPolicy(request: AccessPolicies.DescribeAccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;DescribeAccessPolicyResponse, AccessPolicies.DescribeAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Describes an access policy, which specifies an identity's access to an IoT SiteWise Monitor portal or project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicies.describeAccessPolicy({
    accessPolicyId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeAccessPolicyResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicies.DescribeAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicies
  .describeAccessPolicy({ accessPolicyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAccessPolicyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accessPolicyId</code> | <code>string</code> | The ID of the access policy. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicies.describeAccessPolicy(request)`

- **OnSuccess**: <code>[DescribeAccessPolicyResponse](src/models/describe-access-policy-response.ts)</code>
- **OnError**: throws <code>[AccessPolicies.DescribeAccessPolicyError](src/resources/access-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicies.describeAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAccessPolicyResponse, AccessPolicies.DescribeAccessPolicyError&gt;</code>, with `result.value` of type <code>[DescribeAccessPolicyResponse](src/models/describe-access-policy-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAccessPolicies(request?: AccessPolicies.ListAccessPoliciesRequest, options?: RequestOptions): ApiPromise&lt;ListAccessPoliciesResponse, AccessPolicies.ListAccessPoliciesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of access policies for an identity (an IAM Identity Center user, an IAM Identity Center group, or an IAM user) or an IoT SiteWise Monitor resource (a portal or project).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicies.listAccessPolicies();
  // TODO: Handle 'response' of type ListAccessPoliciesResponse
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicies.ListAccessPoliciesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicies.listAccessPolicies().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAccessPoliciesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>identityType?</code> | <code>[IdentityType](src/models/identity-type.ts)</code> | The type of identity (IAM Identity Center user, IAM Identity Center group, or IAM user). This parameter is required if you specify identityId. |
| <code>identityId?</code> | <code>string</code> | The ID of the identity. This parameter is required if you specify USER or GROUP for identityType. |
| <code>resourceType?</code> | <code>[ResourceType](src/models/resource-type.ts)</code> | The type of resource (portal or project). This parameter is required if you specify resourceId. |
| <code>resourceId?</code> | <code>string</code> | The ID of the resource. This parameter is required if you specify resourceType. |
| <code>iamArn?</code> | <code>string</code> | The ARN of the IAM user. For more information, see IAM ARNs in the IAM User Guide. This parameter is required if you specify IAM for identityType. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicies.listAccessPolicies(request)`

- **OnSuccess**: <code>[ListAccessPoliciesResponse](src/models/list-access-policies-response.ts)</code>
- **OnError**: throws <code>[AccessPolicies.ListAccessPoliciesError](src/resources/access-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicies.listAccessPolicies(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAccessPoliciesResponse, AccessPolicies.ListAccessPoliciesError&gt;</code>, with `result.value` of type <code>[ListAccessPoliciesResponse](src/models/list-access-policies-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAccessPolicy(request: AccessPolicies.UpdateAccessPolicyRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, AccessPolicies.UpdateAccessPolicyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Updates an existing access policy that specifies an identity's access to an IoT SiteWise Monitor portal or project resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.accessPolicies.updateAccessPolicy({ accessPolicyId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type AccessPolicies.UpdateAccessPolicyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.accessPolicies
  .updateAccessPolicy({ accessPolicyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>accessPolicyId</code> | <code>string</code> | The ID of the access policy. |
| <code>body?</code> | <code>[AccessPoliciesRequestUpdateAccessPolicy](src/models/access-policies-request-update-access-policy.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.accessPolicies.updateAccessPolicy(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[AccessPolicies.UpdateAccessPolicyError](src/resources/access-policies.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.accessPolicies.updateAccessPolicy(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, AccessPolicies.UpdateAccessPolicyError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Actions

> Source: [Actions](src/resources/actions.ts)

<details>
<summary><code>describeAction(request: Actions.DescribeActionRequest, options?: RequestOptions): ApiPromise&lt;DescribeActionResponse, Actions.DescribeActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an action.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.actions.describeAction({ actionId: "some example string" });
  // TODO: Handle 'response' of type DescribeActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Actions.DescribeActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.actions.describeAction({ actionId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>actionId</code> | <code>string</code> | The ID of the action. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.actions.describeAction(request)`

- **OnSuccess**: <code>[DescribeActionResponse](src/models/describe-action-response.ts)</code>
- **OnError**: throws <code>[Actions.DescribeActionError](src/resources/actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.actions.describeAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeActionResponse, Actions.DescribeActionError&gt;</code>, with `result.value` of type <code>[DescribeActionResponse](src/models/describe-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeAction(request?: Actions.ExecuteActionRequest, options?: RequestOptions): ApiPromise&lt;ExecuteActionResponse, Actions.ExecuteActionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Executes an action on a target resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.actions.executeAction();
  // TODO: Handle 'response' of type ExecuteActionResponse
} catch (err) {
  // TODO: Handle 'err' of type Actions.ExecuteActionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.actions.executeAction().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExecuteActionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ActionsRequest](src/models/actions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.actions.executeAction(request)`

- **OnSuccess**: <code>[ExecuteActionResponse](src/models/execute-action-response.ts)</code>
- **OnError**: throws <code>[Actions.ExecuteActionError](src/resources/actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.actions.executeAction(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExecuteActionResponse, Actions.ExecuteActionError&gt;</code>, with `result.value` of type <code>[ExecuteActionResponse](src/models/execute-action-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listActions(request: Actions.ListActionsRequest, options?: RequestOptions): ApiPromise&lt;ListActionsResponse, Actions.ListActionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of actions for a specific target resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.actions.listActions({
    targetResourceType: TargetResourceType.Asset,
    targetResourceId: "some example string",
  });
  // TODO: Handle 'response' of type ListActionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Actions.ListActionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.actions
  .listActions({ targetResourceType: TargetResourceType.Asset, targetResourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListActionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>targetResourceType</code> | <code>[TargetResourceType](src/models/target-resource-type.ts)</code> | The type of resource. |
| <code>targetResourceId</code> | <code>string</code> | The ID of the target resource. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. |
| <code>resolveToResourceType?</code> | <code>[ResolveToResourceType](src/models/resolve-to-resource-type.ts)</code> | The type of the resolved resource. |
| <code>resolveToResourceId?</code> | <code>string</code> | The ID of the resolved resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.actions.listActions(request)`

- **OnSuccess**: <code>[ListActionsResponse](src/models/list-actions-response.ts)</code>
- **OnError**: throws <code>[Actions.ListActionsError](src/resources/actions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.actions.listActions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListActionsResponse, Actions.ListActionsError&gt;</code>, with `result.value` of type <code>[ListActionsResponse](src/models/list-actions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Applications

> Source: [Applications](src/resources/applications.ts)

<details>
<summary><code>createApplication(request?: Applications.CreateApplicationRequest, options?: RequestOptions): ApiPromise&lt;CreateApplicationResponse, Applications.CreateApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new application for the workspace and IdC application provided

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.createApplication();
  // TODO: Handle 'response' of type CreateApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.CreateApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.createApplication().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ApplicationsRequest](src/models/applications-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.createApplication(request)`

- **OnSuccess**: <code>[CreateApplicationResponse](src/models/create-application-response.ts)</code>
- **OnError**: throws <code>[Applications.CreateApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.createApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateApplicationResponse, Applications.CreateApplicationError&gt;</code>, with `result.value` of type <code>[CreateApplicationResponse](src/models/create-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteApplication(request: Applications.DeleteApplicationRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Applications.DeleteApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an application by ID

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.deleteApplication({
    workspaceName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Applications.DeleteApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .deleteApplication({ workspaceName: "some example string", id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | Name of the workspace to associate with the underlying Application |
| <code>id</code> | <code>string</code> | ID of the Application to delete |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.deleteApplication(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Applications.DeleteApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.deleteApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Applications.DeleteApplicationError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeApplication(request: Applications.DescribeApplicationRequest, options?: RequestOptions): ApiPromise&lt;DescribeApplicationResponse, Applications.DescribeApplicationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves Application details based on the ID

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.describeApplication({
    workspaceName: "some example string",
    id: "some example string",
  });
  // TODO: Handle 'response' of type DescribeApplicationResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.DescribeApplicationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications
  .describeApplication({ workspaceName: "some example string", id: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeApplicationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | Name of the workspace to associate with the underlying Application |
| <code>id</code> | <code>string</code> | ID of the Application |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.describeApplication(request)`

- **OnSuccess**: <code>[DescribeApplicationResponse](src/models/describe-application-response.ts)</code>
- **OnError**: throws <code>[Applications.DescribeApplicationError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.describeApplication(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeApplicationResponse, Applications.DescribeApplicationError&gt;</code>, with `result.value` of type <code>[DescribeApplicationResponse](src/models/describe-application-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listApplications(request?: Applications.ListApplicationsRequest, options?: RequestOptions): ApiPromise&lt;ListApplicationsResponse, Applications.ListApplicationsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of existing applications

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.applications.listApplications();
  // TODO: Handle 'response' of type ListApplicationsResponse
} catch (err) {
  // TODO: Handle 'err' of type Applications.ListApplicationsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.applications.listApplications().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListApplicationsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>maxResults?</code> | <code>number</code> | Maximum number of results to return |
| <code>nextToken?</code> | <code>string</code> | Next Page Token |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.applications.listApplications(request)`

- **OnSuccess**: <code>[ListApplicationsResponse](src/models/list-applications-response.ts)</code>
- **OnError**: throws <code>[Applications.ListApplicationsError](src/resources/applications.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.applications.listApplications(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListApplicationsResponse, Applications.ListApplicationsError&gt;</code>, with `result.value` of type <code>[ListApplicationsResponse](src/models/list-applications-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AssetModelInterfaceRelationship

> Source: [AssetModelInterfaceRelationship](src/resources/asset-model-interface-relationship.ts)

<details>
<summary><code>deleteAssetModelInterfaceRelationship(request: AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipRequest, options?: RequestOptions): ApiPromise&lt;DeleteAssetModelInterfaceRelationshipResponse, AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an interface relationship between an asset model and an interface asset model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetModelInterfaceRelationship.deleteAssetModelInterfaceRelationship({
    assetModelId: "some example string",
    interfaceAssetModelId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteAssetModelInterfaceRelationshipResponse
} catch (err) {
  // TODO: Handle 'err' of type AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetModelInterfaceRelationship
  .deleteAssetModelInterfaceRelationship({
    assetModelId: "some example string",
    interfaceAssetModelId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAssetModelInterfaceRelationshipResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID. |
| <code>interfaceAssetModelId</code> | <code>string</code> | The ID of the interface asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID. |
| <code>clientToken?</code> | <code>string</code> | A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetModelInterfaceRelationship.deleteAssetModelInterfaceRelationship(request)`

- **OnSuccess**: <code>[DeleteAssetModelInterfaceRelationshipResponse](src/models/delete-asset-model-interface-relationship-response.ts)</code>
- **OnError**: throws <code>[AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipError](src/resources/asset-model-interface-relationship.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetModelInterfaceRelationship.deleteAssetModelInterfaceRelationship(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAssetModelInterfaceRelationshipResponse, AssetModelInterfaceRelationship.DeleteAssetModelInterfaceRelationshipError&gt;</code>, with `result.value` of type <code>[DeleteAssetModelInterfaceRelationshipResponse](src/models/delete-asset-model-interface-relationship-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAssetModelInterfaceRelationship(request: AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipRequest, options?: RequestOptions): ApiPromise&lt;DescribeAssetModelInterfaceRelationshipResponse, AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an interface relationship between an asset model and an interface asset model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetModelInterfaceRelationship.describeAssetModelInterfaceRelationship({
    assetModelId: "some example string",
    interfaceAssetModelId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeAssetModelInterfaceRelationshipResponse
} catch (err) {
  // TODO: Handle 'err' of type AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetModelInterfaceRelationship
  .describeAssetModelInterfaceRelationship({
    assetModelId: "some example string",
    interfaceAssetModelId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAssetModelInterfaceRelationshipResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID. |
| <code>interfaceAssetModelId</code> | <code>string</code> | The ID of the interface asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetModelInterfaceRelationship.describeAssetModelInterfaceRelationship(request)`

- **OnSuccess**: <code>[DescribeAssetModelInterfaceRelationshipResponse](src/models/describe-asset-model-interface-relationship-response.ts)</code>
- **OnError**: throws <code>[AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipError](src/resources/asset-model-interface-relationship.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetModelInterfaceRelationship.describeAssetModelInterfaceRelationship(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAssetModelInterfaceRelationshipResponse, AssetModelInterfaceRelationship.DescribeAssetModelInterfaceRelationshipError&gt;</code>, with `result.value` of type <code>[DescribeAssetModelInterfaceRelationshipResponse](src/models/describe-asset-model-interface-relationship-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putAssetModelInterfaceRelationship(request: AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipRequest, options?: RequestOptions): ApiPromise&lt;PutAssetModelInterfaceRelationshipResponse, AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates or updates an interface relationship between an asset model and an interface asset model. This operation applies an interface to an asset model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetModelInterfaceRelationship.putAssetModelInterfaceRelationship({
    assetModelId: "some example string",
    interfaceAssetModelId: "some example string",
  });
  // TODO: Handle 'response' of type PutAssetModelInterfaceRelationshipResponse
} catch (err) {
  // TODO: Handle 'err' of type AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetModelInterfaceRelationship
  .putAssetModelInterfaceRelationship({
    assetModelId: "some example string",
    interfaceAssetModelId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutAssetModelInterfaceRelationshipResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID. |
| <code>interfaceAssetModelId</code> | <code>string</code> | The ID of the interface asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID. |
| <code>body?</code> | <code>[AssetModelsInterfaceAssetModelInterfaceRelationshipRequest](src/models/asset-models-interface-asset-model-interface-relationship-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetModelInterfaceRelationship.putAssetModelInterfaceRelationship(request)`

- **OnSuccess**: <code>[PutAssetModelInterfaceRelationshipResponse](src/models/put-asset-model-interface-relationship-response.ts)</code>
- **OnError**: throws <code>[AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipError](src/resources/asset-model-interface-relationship.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetModelInterfaceRelationship.putAssetModelInterfaceRelationship(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutAssetModelInterfaceRelationshipResponse, AssetModelInterfaceRelationship.PutAssetModelInterfaceRelationshipError&gt;</code>, with `result.value` of type <code>[PutAssetModelInterfaceRelationshipResponse](src/models/put-asset-model-interface-relationship-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## AssetModels

> Source: [AssetModels](src/resources/asset-models.ts)

<details>
<summary><code>createAssetModel(request?: AssetModels.CreateAssetModelRequest, options?: RequestOptions): ApiPromise&lt;CreateAssetModelResponse, AssetModels.CreateAssetModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an asset model from specified property and hierarchy definitions. You create assets from asset models. With asset models, you can easily create assets of the same type that have standardized definitions. Each asset created from a model inherits the asset model's property and hierarchy definitions. For more information, see Defining asset models in the IoT SiteWise User Guide. You can create three types of asset models, ASSET_MODEL, COMPONENT_MODEL, or an INTERFACE. ASSET_MODEL – (default) An asset model that you can use to create assets. Can't be included as a component in another asset model. COMPONENT_MODEL – A reusable component that you can include in the composite models of other asset models. You can't create assets directly from this type of asset model. INTERFACE – An interface is a type of model that defines a standard structure that can be applied to different asset models.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetModels.createAssetModel();
  // TODO: Handle 'response' of type CreateAssetModelResponse
} catch (err) {
  // TODO: Handle 'err' of type AssetModels.CreateAssetModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetModels.createAssetModel().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAssetModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AssetModelsRequest](src/models/asset-models-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetModels.createAssetModel(request)`

- **OnSuccess**: <code>[CreateAssetModelResponse](src/models/create-asset-model-response.ts)</code>
- **OnError**: throws <code>[AssetModels.CreateAssetModelError](src/resources/asset-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetModels.createAssetModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAssetModelResponse, AssetModels.CreateAssetModelError&gt;</code>, with `result.value` of type <code>[CreateAssetModelResponse](src/models/create-asset-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAssetModel(request: AssetModels.DeleteAssetModelRequest, options?: RequestOptions): ApiPromise&lt;DeleteAssetModelResponse, AssetModels.DeleteAssetModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an asset model. This action can't be undone. You must delete all assets created from an asset model before you can delete the model. Also, you can't delete an asset model if a parent asset model exists that contains a property formula expression that depends on the asset model that you want to delete. For more information, see Deleting assets and models in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetModels.deleteAssetModel({ assetModelId: "some example string" });
  // TODO: Handle 'response' of type DeleteAssetModelResponse
} catch (err) {
  // TODO: Handle 'err' of type AssetModels.DeleteAssetModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetModels
  .deleteAssetModel({ assetModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAssetModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model to delete. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>clientToken?</code> | <code>string</code> | A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required. |
| <code>ifMatch?</code> | <code>string</code> | The expected current entity tag (ETag) for the asset model’s latest or active version (specified using matchForVersionType). The delete request is rejected if the tag does not match the latest or active version's current entity tag. See Optimistic locking for asset model writes in the IoT SiteWise User Guide. |
| <code>ifNoneMatch?</code> | <code>string</code> | Accepts * to reject the delete request if an active version (specified using matchForVersionType as ACTIVE) already exists for the asset model. |
| <code>matchForVersionType?</code> | <code>[MatchForVersionType](src/models/match-for-version-type.ts)</code> | Specifies the asset model version type (LATEST or ACTIVE) used in conjunction with If-Match or If-None-Match headers to determine the target ETag for the delete operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetModels.deleteAssetModel(request)`

- **OnSuccess**: <code>[DeleteAssetModelResponse](src/models/delete-asset-model-response.ts)</code>
- **OnError**: throws <code>[AssetModels.DeleteAssetModelError](src/resources/asset-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetModels.deleteAssetModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAssetModelResponse, AssetModels.DeleteAssetModelError&gt;</code>, with `result.value` of type <code>[DeleteAssetModelResponse](src/models/delete-asset-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAssetModel(request: AssetModels.DescribeAssetModelRequest, options?: RequestOptions): ApiPromise&lt;DescribeAssetModelResponse, AssetModels.DescribeAssetModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an asset model. This includes details about the asset model's properties, hierarchies, composite models, and any interface relationships if the asset model implements interfaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetModels.describeAssetModel({ assetModelId: "some example string" });
  // TODO: Handle 'response' of type DescribeAssetModelResponse
} catch (err) {
  // TODO: Handle 'err' of type AssetModels.DescribeAssetModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetModels
  .describeAssetModel({ assetModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAssetModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>excludeProperties?</code> | <code>boolean</code> | Whether or not to exclude asset model properties from the response. |
| <code>assetModelVersion?</code> | <code>string</code> | The version alias that specifies the latest or active version of the asset model. The details are returned in the response. The default value is LATEST. See Asset model versions in the IoT SiteWise User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetModels.describeAssetModel(request)`

- **OnSuccess**: <code>[DescribeAssetModelResponse](src/models/describe-asset-model-response.ts)</code>
- **OnError**: throws <code>[AssetModels.DescribeAssetModelError](src/resources/asset-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetModels.describeAssetModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAssetModelResponse, AssetModels.DescribeAssetModelError&gt;</code>, with `result.value` of type <code>[DescribeAssetModelResponse](src/models/describe-asset-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetModelProperties(request: AssetModels.ListAssetModelPropertiesRequest, options?: RequestOptions): ApiPromise&lt;ListAssetModelPropertiesResponse, AssetModels.ListAssetModelPropertiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of properties associated with an asset model. If you update properties associated with the model before you finish listing all the properties, you need to start all over again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetModels.listAssetModelProperties({ assetModelId: "some example string" });
  // TODO: Handle 'response' of type ListAssetModelPropertiesResponse
} catch (err) {
  // TODO: Handle 'err' of type AssetModels.ListAssetModelPropertiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetModels
  .listAssetModelProperties({ assetModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetModelPropertiesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. If not specified, the default value is 50. |
| <code>filter?</code> | <code>[Filter](src/models/filter.ts)</code> | Filters the requested list of asset model properties. You can choose one of the following options: ALL – The list includes all asset model properties for a given asset model ID. BASE – The list includes only base asset model properties for a given asset model ID. Default: BASE |
| <code>assetModelVersion?</code> | <code>string</code> | The version alias that specifies the latest or active version of the asset model. The details are returned in the response. The default value is LATEST. See Asset model versions in the IoT SiteWise User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetModels.listAssetModelProperties(request)`

- **OnSuccess**: <code>[ListAssetModelPropertiesResponse](src/models/list-asset-model-properties-response.ts)</code>
- **OnError**: throws <code>[AssetModels.ListAssetModelPropertiesError](src/resources/asset-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetModels.listAssetModelProperties(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetModelPropertiesResponse, AssetModels.ListAssetModelPropertiesError&gt;</code>, with `result.value` of type <code>[ListAssetModelPropertiesResponse](src/models/list-asset-model-properties-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetModels(request?: AssetModels.ListAssetModelsRequest, options?: RequestOptions): ApiPromise&lt;ListAssetModelsResponse, AssetModels.ListAssetModelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of summaries of all asset models.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetModels.listAssetModels();
  // TODO: Handle 'response' of type ListAssetModelsResponse
} catch (err) {
  // TODO: Handle 'err' of type AssetModels.ListAssetModelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetModels.listAssetModels().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetModelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelTypes?</code> | <code>[AssetModelTypeListAssetModels](src/models/asset-model-type-list-asset-models.ts)[]</code> | The type of asset model. If you don't provide an assetModelTypes, all types of asset models are returned. ASSET_MODEL – An asset model that you can use to create assets. Can't be included as a component in another asset model. COMPONENT_MODEL – A reusable component that you can include in the composite models of other asset models. You can't create assets directly from this type of asset model. INTERFACE – An interface is a type of model that defines a standard structure that can be applied to different asset models. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |
| <code>assetModelVersion?</code> | <code>string</code> | The version alias that specifies the latest or active version of the asset model. The details are returned in the response. The default value is LATEST. See Asset model versions in the IoT SiteWise User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetModels.listAssetModels(request)`

- **OnSuccess**: <code>[ListAssetModelsResponse](src/models/list-asset-models-response.ts)</code>
- **OnError**: throws <code>[AssetModels.ListAssetModelsError](src/resources/asset-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetModels.listAssetModels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetModelsResponse, AssetModels.ListAssetModelsError&gt;</code>, with `result.value` of type <code>[ListAssetModelsResponse](src/models/list-asset-models-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listInterfaceRelationships(request: AssetModels.ListInterfaceRelationshipsRequest, options?: RequestOptions): ApiPromise&lt;ListInterfaceRelationshipsResponse, AssetModels.ListInterfaceRelationshipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of asset models that have a specific interface asset model applied to them.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetModels.listInterfaceRelationships({
    interfaceAssetModelId: "some example string",
  });
  // TODO: Handle 'response' of type ListInterfaceRelationshipsResponse
} catch (err) {
  // TODO: Handle 'err' of type AssetModels.ListInterfaceRelationshipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetModels
  .listInterfaceRelationships({ interfaceAssetModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListInterfaceRelationshipsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>interfaceAssetModelId</code> | <code>string</code> | The ID of the interface asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetModels.listInterfaceRelationships(request)`

- **OnSuccess**: <code>[ListInterfaceRelationshipsResponse](src/models/list-interface-relationships-response.ts)</code>
- **OnError**: throws <code>[AssetModels.ListInterfaceRelationshipsError](src/resources/asset-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetModels.listInterfaceRelationships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListInterfaceRelationshipsResponse, AssetModels.ListInterfaceRelationshipsError&gt;</code>, with `result.value` of type <code>[ListInterfaceRelationshipsResponse](src/models/list-interface-relationships-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssetModel(request: AssetModels.UpdateAssetModelRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssetModelResponse, AssetModels.UpdateAssetModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an asset model and all of the assets that were created from the model. Each asset created from the model inherits the updated asset model's property and hierarchy definitions. For more information, see Updating assets and models in the IoT SiteWise User Guide. If you remove a property from an asset model, IoT SiteWise deletes all previous data for that property. You can’t change the type or data type of an existing property. To replace an existing asset model property with a new one with the same name, do the following: Submit an UpdateAssetModel request with the entire existing property removed. Submit a second UpdateAssetModel request that includes the new property. The new asset property will have the same name as the previous one and IoT SiteWise will generate a new unique id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assetModels.updateAssetModel({ assetModelId: "some example string" });
  // TODO: Handle 'response' of type UpdateAssetModelResponse
} catch (err) {
  // TODO: Handle 'err' of type AssetModels.UpdateAssetModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assetModels
  .updateAssetModel({ assetModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssetModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model to update. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>ifMatch?</code> | <code>string</code> | The expected current entity tag (ETag) for the asset model’s latest or active version (specified using matchForVersionType). The update request is rejected if the tag does not match the latest or active version's current entity tag. See Optimistic locking for asset model writes in the IoT SiteWise User Guide. |
| <code>ifNoneMatch?</code> | <code>string</code> | Accepts * to reject the update request if an active version (specified using matchForVersionType as ACTIVE) already exists for the asset model. |
| <code>matchForVersionType?</code> | <code>[MatchForVersionType](src/models/match-for-version-type.ts)</code> | Specifies the asset model version type (LATEST or ACTIVE) used in conjunction with If-Match or If-None-Match headers to determine the target ETag for the update operation. |
| <code>body?</code> | <code>[AssetModelsRequestUpdateAssetModel](src/models/asset-models-request-update-asset-model.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assetModels.updateAssetModel(request)`

- **OnSuccess**: <code>[UpdateAssetModelResponse](src/models/update-asset-model-response.ts)</code>
- **OnError**: throws <code>[AssetModels.UpdateAssetModelError](src/resources/asset-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assetModels.updateAssetModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssetModelResponse, AssetModels.UpdateAssetModelError&gt;</code>, with `result.value` of type <code>[UpdateAssetModelResponse](src/models/update-asset-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Assets

> Source: [Assets](src/resources/assets.ts)

<details>
<summary><code>associateAssets(request: Assets.AssociateAssetsRequest, options?: RequestOptions): ApiPromise&lt;string, Assets.AssociateAssetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a child asset with the given parent asset through a hierarchy defined in the parent asset's model. For more information, see Associating assets in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.associateAssets({ assetId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Assets.AssociateAssetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.associateAssets({ assetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the parent asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>body?</code> | <code>[AssetsAssociateRequest](src/models/assets-associate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.associateAssets(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Assets.AssociateAssetsError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.associateAssets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Assets.AssociateAssetsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchAssociateProjectAssets(request: Assets.BatchAssociateProjectAssetsRequest, options?: RequestOptions): ApiPromise&lt;BatchAssociateProjectAssetsResponse, Assets.BatchAssociateProjectAssetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Associates a group (batch) of assets with an IoT SiteWise Monitor project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.batchAssociateProjectAssets({ projectId: "some example string" });
  // TODO: Handle 'response' of type BatchAssociateProjectAssetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.BatchAssociateProjectAssetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .batchAssociateProjectAssets({ projectId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchAssociateProjectAssetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>projectId</code> | <code>string</code> | The ID of the project to which to associate the assets. |
| <code>body?</code> | <code>[ProjectsAssetsAssociateRequest](src/models/projects-assets-associate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.batchAssociateProjectAssets(request)`

- **OnSuccess**: <code>[BatchAssociateProjectAssetsResponse](src/models/batch-associate-project-assets-response.ts)</code>
- **OnError**: throws <code>[Assets.BatchAssociateProjectAssetsError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.batchAssociateProjectAssets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchAssociateProjectAssetsResponse, Assets.BatchAssociateProjectAssetsError&gt;</code>, with `result.value` of type <code>[BatchAssociateProjectAssetsResponse](src/models/batch-associate-project-assets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDisassociateProjectAssets(request: Assets.BatchDisassociateProjectAssetsRequest, options?: RequestOptions): ApiPromise&lt;BatchDisassociateProjectAssetsResponse, Assets.BatchDisassociateProjectAssetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a group (batch) of assets from an IoT SiteWise Monitor project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.batchDisassociateProjectAssets({ projectId: "some example string" });
  // TODO: Handle 'response' of type BatchDisassociateProjectAssetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.BatchDisassociateProjectAssetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .batchDisassociateProjectAssets({ projectId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDisassociateProjectAssetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>projectId</code> | <code>string</code> | The ID of the project from which to disassociate the assets. |
| <code>body?</code> | <code>[ProjectsAssetsDisassociateRequest](src/models/projects-assets-disassociate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.batchDisassociateProjectAssets(request)`

- **OnSuccess**: <code>[BatchDisassociateProjectAssetsResponse](src/models/batch-disassociate-project-assets-response.ts)</code>
- **OnError**: throws <code>[Assets.BatchDisassociateProjectAssetsError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.batchDisassociateProjectAssets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDisassociateProjectAssetsResponse, Assets.BatchDisassociateProjectAssetsError&gt;</code>, with `result.value` of type <code>[BatchDisassociateProjectAssetsResponse](src/models/batch-disassociate-project-assets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createAsset(request?: Assets.CreateAssetRequest, options?: RequestOptions): ApiPromise&lt;CreateAssetResponse, Assets.CreateAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an asset from an existing asset model. For more information, see Creating assets in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.createAsset();
  // TODO: Handle 'response' of type CreateAssetResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.CreateAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.createAsset().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAssetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AssetsRequest](src/models/assets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.createAsset(request)`

- **OnSuccess**: <code>[CreateAssetResponse](src/models/create-asset-response.ts)</code>
- **OnError**: throws <code>[Assets.CreateAssetError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.createAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAssetResponse, Assets.CreateAssetError&gt;</code>, with `result.value` of type <code>[CreateAssetResponse](src/models/create-asset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAsset(request: Assets.DeleteAssetRequest, options?: RequestOptions): ApiPromise&lt;DeleteAssetResponse, Assets.DeleteAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes an asset. This action can't be undone. For more information, see Deleting assets and models in the IoT SiteWise User Guide. You can't delete an asset that's associated to another asset. For more information, see DisassociateAssets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.deleteAsset({ assetId: "some example string" });
  // TODO: Handle 'response' of type DeleteAssetResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.DeleteAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.deleteAsset({ assetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAssetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset to delete. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>clientToken?</code> | <code>string</code> | A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.deleteAsset(request)`

- **OnSuccess**: <code>[DeleteAssetResponse](src/models/delete-asset-response.ts)</code>
- **OnError**: throws <code>[Assets.DeleteAssetError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.deleteAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAssetResponse, Assets.DeleteAssetError&gt;</code>, with `result.value` of type <code>[DeleteAssetResponse](src/models/delete-asset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAsset(request: Assets.DescribeAssetRequest, options?: RequestOptions): ApiPromise&lt;DescribeAssetResponse, Assets.DescribeAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.describeAsset({ assetId: "some example string" });
  // TODO: Handle 'response' of type DescribeAssetResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.DescribeAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.describeAsset({ assetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAssetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>excludeProperties?</code> | <code>boolean</code> | Whether or not to exclude asset properties from the response. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.describeAsset(request)`

- **OnSuccess**: <code>[DescribeAssetResponse](src/models/describe-asset-response.ts)</code>
- **OnError**: throws <code>[Assets.DescribeAssetError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.describeAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAssetResponse, Assets.DescribeAssetError&gt;</code>, with `result.value` of type <code>[DescribeAssetResponse](src/models/describe-asset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAssetProperty(request: Assets.DescribeAssetPropertyRequest, options?: RequestOptions): ApiPromise&lt;DescribeAssetPropertyResponse, Assets.DescribeAssetPropertyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an asset property. When you call this operation for an attribute property, this response includes the default attribute value that you define in the asset model. If you update the default value in the model, this operation's response includes the new default value. This operation doesn't return the value of the asset property. To get the value of an asset property, use GetAssetPropertyValue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.describeAssetProperty({
    assetId: "some example string",
    propertyId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeAssetPropertyResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.DescribeAssetPropertyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .describeAssetProperty({ assetId: "some example string", propertyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAssetPropertyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>propertyId</code> | <code>string</code> | The ID of the asset property. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.describeAssetProperty(request)`

- **OnSuccess**: <code>[DescribeAssetPropertyResponse](src/models/describe-asset-property-response.ts)</code>
- **OnError**: throws <code>[Assets.DescribeAssetPropertyError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.describeAssetProperty(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAssetPropertyResponse, Assets.DescribeAssetPropertyError&gt;</code>, with `result.value` of type <code>[DescribeAssetPropertyResponse](src/models/describe-asset-property-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateAssets(request: Assets.DisassociateAssetsRequest, options?: RequestOptions): ApiPromise&lt;string, Assets.DisassociateAssetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a child asset from the given parent asset through a hierarchy defined in the parent asset's model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.disassociateAssets({ assetId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Assets.DisassociateAssetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.disassociateAssets({ assetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the parent asset from which to disassociate the child asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>body?</code> | <code>[AssetsDisassociateRequest](src/models/assets-disassociate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.disassociateAssets(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Assets.DisassociateAssetsError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.disassociateAssets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Assets.DisassociateAssetsError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetProperties(request: Assets.ListAssetPropertiesRequest, options?: RequestOptions): ApiPromise&lt;ListAssetPropertiesResponse, Assets.ListAssetPropertiesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of properties associated with an asset. If you update properties associated with the model before you finish listing all the properties, you need to start all over again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.listAssetProperties({ assetId: "some example string" });
  // TODO: Handle 'response' of type ListAssetPropertiesResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.ListAssetPropertiesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.listAssetProperties({ assetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetPropertiesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. If not specified, the default value is 50. |
| <code>filter?</code> | <code>[FilterListAssetProperties](src/models/filter-list-asset-properties.ts)</code> | Filters the requested list of asset properties. You can choose one of the following options: ALL – The list includes all asset properties for a given asset model ID. BASE – The list includes only base asset properties for a given asset model ID. Default: BASE |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.listAssetProperties(request)`

- **OnSuccess**: <code>[ListAssetPropertiesResponse](src/models/list-asset-properties-response.ts)</code>
- **OnError**: throws <code>[Assets.ListAssetPropertiesError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.listAssetProperties(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetPropertiesResponse, Assets.ListAssetPropertiesError&gt;</code>, with `result.value` of type <code>[ListAssetPropertiesResponse](src/models/list-asset-properties-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetRelationships(request: Assets.ListAssetRelationshipsRequest, options?: RequestOptions): ApiPromise&lt;ListAssetRelationshipsResponse, Assets.ListAssetRelationshipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of asset relationships for an asset. You can use this operation to identify an asset's root asset and all associated assets between that asset and its root.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.listAssetRelationships({
    assetId: "some example string",
    traversalType: TraversalType.PathToRoot,
  });
  // TODO: Handle 'response' of type ListAssetRelationshipsResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.ListAssetRelationshipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .listAssetRelationships({ assetId: "some example string", traversalType: TraversalType.PathToRoot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetRelationshipsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>traversalType</code> | <code>[TraversalType](src/models/traversal-type.ts)</code> | The type of traversal to use to identify asset relationships. Choose the following option: PATH_TO_ROOT – Identify the asset's parent assets up to the root asset. The asset that you specify in assetId is the first result in the list of assetRelationshipSummaries, and the root asset is the last result. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.listAssetRelationships(request)`

- **OnSuccess**: <code>[ListAssetRelationshipsResponse](src/models/list-asset-relationships-response.ts)</code>
- **OnError**: throws <code>[Assets.ListAssetRelationshipsError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.listAssetRelationships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetRelationshipsResponse, Assets.ListAssetRelationshipsError&gt;</code>, with `result.value` of type <code>[ListAssetRelationshipsResponse](src/models/list-asset-relationships-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssets(request?: Assets.ListAssetsRequest, options?: RequestOptions): ApiPromise&lt;ListAssetsResponse, Assets.ListAssetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of asset summaries. You can use this operation to do the following: List assets based on a specific asset model. List top-level assets. You can't use this operation to list all assets. To retrieve summaries for all of your assets, use ListAssetModels to get all of your asset model IDs. Then, use ListAssets to get all assets for each asset model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.listAssets();
  // TODO: Handle 'response' of type ListAssetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.ListAssetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.listAssets().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |
| <code>assetModelId?</code> | <code>string</code> | The ID of the asset model by which to filter the list of assets. This parameter is required if you choose ALL for filter. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>filter?</code> | <code>[FilterAwsIoTSiteWiseAssetsApi](src/models/filter-aws-io-tsite-wise-assets-api.ts)</code> | The filter for the requested list of assets. Choose one of the following options: ALL – The list includes all assets for a given asset model ID. The assetModelId parameter is required if you filter by ALL. TOP_LEVEL – The list includes only top-level assets in the asset hierarchy tree. Default: ALL |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.listAssets(request)`

- **OnSuccess**: <code>[ListAssetsResponse](src/models/list-assets-response.ts)</code>
- **OnError**: throws <code>[Assets.ListAssetsError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.listAssets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetsResponse, Assets.ListAssetsError&gt;</code>, with `result.value` of type <code>[ListAssetsResponse](src/models/list-assets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssociatedAssets(request: Assets.ListAssociatedAssetsRequest, options?: RequestOptions): ApiPromise&lt;ListAssociatedAssetsResponse, Assets.ListAssociatedAssetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of associated assets. You can use this operation to do the following: CHILD - List all child assets associated to the asset. PARENT - List the asset's parent asset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.listAssociatedAssets({ assetId: "some example string" });
  // TODO: Handle 'response' of type ListAssociatedAssetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.ListAssociatedAssetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.listAssociatedAssets({ assetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssociatedAssetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset to query. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>hierarchyId?</code> | <code>string</code> | (Optional) If you don't provide a hierarchyId, all the immediate assets in the traversalDirection will be returned. The ID of the hierarchy by which child assets are associated to the asset. (This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide.) For more information, see Asset hierarchies in the IoT SiteWise User Guide. |
| <code>traversalDirection?</code> | <code>[TraversalDirection](src/models/traversal-direction.ts)</code> | The direction to list associated assets. Choose one of the following options: CHILD – The list includes all child assets associated to the asset. PARENT – The list includes the asset's parent asset. Default: CHILD |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.listAssociatedAssets(request)`

- **OnSuccess**: <code>[ListAssociatedAssetsResponse](src/models/list-associated-assets-response.ts)</code>
- **OnError**: throws <code>[Assets.ListAssociatedAssetsError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.listAssociatedAssets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssociatedAssetsResponse, Assets.ListAssociatedAssetsError&gt;</code>, with `result.value` of type <code>[ListAssociatedAssetsResponse](src/models/list-associated-assets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProjectAssets(request: Assets.ListProjectAssetsRequest, options?: RequestOptions): ApiPromise&lt;ListProjectAssetsResponse, Assets.ListProjectAssetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of assets associated with an IoT SiteWise Monitor project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.listProjectAssets({ projectId: "some example string" });
  // TODO: Handle 'response' of type ListProjectAssetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.ListProjectAssetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.listProjectAssets({ projectId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProjectAssetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>projectId</code> | <code>string</code> | The ID of the project. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.listProjectAssets(request)`

- **OnSuccess**: <code>[ListProjectAssetsResponse](src/models/list-project-assets-response.ts)</code>
- **OnError**: throws <code>[Assets.ListProjectAssetsError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.listProjectAssets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProjectAssetsResponse, Assets.ListProjectAssetsError&gt;</code>, with `result.value` of type <code>[ListProjectAssetsResponse](src/models/list-project-assets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAsset(request: Assets.UpdateAssetRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssetResponse, Assets.UpdateAssetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an asset's name. For more information, see Updating assets and models in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.updateAsset({ assetId: "some example string" });
  // TODO: Handle 'response' of type UpdateAssetResponse
} catch (err) {
  // TODO: Handle 'err' of type Assets.UpdateAssetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets.updateAsset({ assetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset to update. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>body?</code> | <code>[AssetsRequestUpdateAsset](src/models/assets-request-update-asset.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.updateAsset(request)`

- **OnSuccess**: <code>[UpdateAssetResponse](src/models/update-asset-response.ts)</code>
- **OnError**: throws <code>[Assets.UpdateAssetError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.updateAsset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssetResponse, Assets.UpdateAssetError&gt;</code>, with `result.value` of type <code>[UpdateAssetResponse](src/models/update-asset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssetProperty(request: Assets.UpdateAssetPropertyRequest, options?: RequestOptions): ApiPromise&lt;string, Assets.UpdateAssetPropertyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an asset property's alias and notification state. This operation overwrites the property's existing alias and notification state. To keep your existing property's alias or notification state, you must include the existing values in the UpdateAssetProperty request. For more information, see DescribeAssetProperty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.assets.updateAssetProperty({
    assetId: "some example string",
    propertyId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Assets.UpdateAssetPropertyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.assets
  .updateAssetProperty({ assetId: "some example string", propertyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset to be updated. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>propertyId</code> | <code>string</code> | The ID of the asset property to be updated. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>body?</code> | <code>[AssetsPropertiesRequest](src/models/assets-properties-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.assets.updateAssetProperty(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Assets.UpdateAssetPropertyError](src/resources/assets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.assets.updateAssetProperty(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Assets.UpdateAssetPropertyError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Cancel

> Source: [Cancel](src/resources/cancel.ts)

<details>
<summary><code>cancelEnrichmentJob(request: Cancel.CancelEnrichmentJobRequest, options?: RequestOptions): ApiPromise&lt;CancelEnrichmentJobResponse, Cancel.CancelEnrichmentJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a running or pending enrichment job. This is an idempotent operation—calling it multiple times with the same jobId is safe and returns the current status. Behavior Jobs in PENDING or RUNNING status transition to CANCELLED Jobs in RUNNING state may not be cancellable once they have progressed to certain processing stages Jobs already in terminal states (COMPLETED, FAILED, TIMED_OUT) cannot be cancelled; the operation returns a ConflictingOperationException Cancelling an already-CANCELLED job is a no-op and returns the current status (idempotent behavior) The API responds immediately after recording the cancellation Cleanup of job resources happens asynchronously in the background When to Cancel Cancel a job when: The job is taking longer than expected The job was created with incorrect parameters You no longer need the results Idempotency You can safely retry cancellation requests. Calling CancelEnrichmentJob multiple times for the same job returns the current status without error as long as the job is not in a terminal state other than CANCELLED.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cancel.cancelEnrichmentJob({
    workspaceName: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type CancelEnrichmentJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Cancel.CancelEnrichmentJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cancel
  .cancelEnrichmentJob({ workspaceName: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelEnrichmentJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the IoT SiteWise workspace containing the enrichment job to cancel. |
| <code>jobId</code> | <code>string</code> | The unique identifier of the enrichment job to cancel. This is the jobId returned by CreateEnrichmentJob. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cancel.cancelEnrichmentJob(request)`

- **OnSuccess**: <code>[CancelEnrichmentJobResponse](src/models/cancel-enrichment-job-response.ts)</code>
- **OnError**: throws <code>[Cancel.CancelEnrichmentJobError](src/resources/cancel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cancel.cancelEnrichmentJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelEnrichmentJobResponse, Cancel.CancelEnrichmentJobError&gt;</code>, with `result.value` of type <code>[CancelEnrichmentJobResponse](src/models/cancel-enrichment-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelPipelineExecution(request: Cancel.CancelPipelineExecutionRequest, options?: RequestOptions): ApiPromise&lt;CancelPipelineExecutionResponse, Cancel.CancelPipelineExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a pipeline execution in the specified workspace. If the execution is not in a terminal state (such as NOT_STARTED or RUNNING), it transitions to CANCELLING and asynchronously to CANCELLED. This operation is idempotent: calling it on an execution that is already CANCELLING or CANCELLED returns success with the current state. Calling it on a terminal execution (SUCCEEDED or FAILED) returns a conflict error. You can optionally provide a reason; it is returned in the stateDetails field when you describe the execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cancel.cancelPipelineExecution({
    workspaceName: "some example string",
    pipelineName: "some example string",
    pipelineExecutionId: "some example string",
  });
  // TODO: Handle 'response' of type CancelPipelineExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Cancel.CancelPipelineExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cancel
  .cancelPipelineExecution({
    workspaceName: "some example string",
    pipelineName: "some example string",
    pipelineExecutionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelPipelineExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline. |
| <code>pipelineExecutionId</code> | <code>string</code> | The unique identifier of the pipeline execution. |
| <code>body?</code> | <code>[WorkspacesPipelinesExecutionsPipelineExecutionIdCancelRequest](src/models/workspaces-pipelines-executions-pipeline-execution-id-cancel-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cancel.cancelPipelineExecution(request)`

- **OnSuccess**: <code>[CancelPipelineExecutionResponse](src/models/cancel-pipeline-execution-response.ts)</code>
- **OnError**: throws <code>[Cancel.CancelPipelineExecutionError](src/resources/cancel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cancel.cancelPipelineExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelPipelineExecutionResponse, Cancel.CancelPipelineExecutionError&gt;</code>, with `result.value` of type <code>[CancelPipelineExecutionResponse](src/models/cancel-pipeline-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>cancelQuery(request: Cancel.CancelQueryRequest, options?: RequestOptions): ApiPromise&lt;CancelQueryResponse, Cancel.CancelQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Cancels a running query.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.cancel.cancelQuery({
    workspaceName: "some example string",
    queryId: "some example string",
  });
  // TODO: Handle 'response' of type CancelQueryResponse
} catch (err) {
  // TODO: Handle 'err' of type Cancel.CancelQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.cancel
  .cancelQuery({ workspaceName: "some example string", queryId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CancelQueryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace associated with the query. |
| <code>queryId</code> | <code>string</code> | The unique identifier for the query execution to cancel. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.cancel.cancelQuery(request)`

- **OnSuccess**: <code>[CancelQueryResponse](src/models/cancel-query-response.ts)</code>
- **OnError**: throws <code>[Cancel.CancelQueryError](src/resources/cancel.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.cancel.cancelQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CancelQueryResponse, Cancel.CancelQueryError&gt;</code>, with `result.value` of type <code>[CancelQueryResponse](src/models/cancel-query-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## CompositeModels

> Source: [CompositeModels](src/resources/composite-models.ts)

<details>
<summary><code>createAssetModelCompositeModel(request: CompositeModels.CreateAssetModelCompositeModelRequest, options?: RequestOptions): ApiPromise&lt;CreateAssetModelCompositeModelResponse, CompositeModels.CreateAssetModelCompositeModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a custom composite model from specified property and hierarchy definitions. There are two types of custom composite models, inline and component-model-based. Use component-model-based custom composite models to define standard, reusable components. A component-model-based custom composite model consists of a name, a description, and the ID of the component model it references. A component-model-based custom composite model has no properties of its own; its referenced component model provides its associated properties to any created assets. For more information, see Custom composite models (Components) in the IoT SiteWise User Guide. Use inline custom composite models to organize the properties of an asset model. The properties of inline custom composite models are local to the asset model where they are included and can't be used to create multiple assets. To create a component-model-based model, specify the composedAssetModelId of an existing asset model with assetModelType of COMPONENT_MODEL. To create an inline model, specify the assetModelCompositeModelProperties and don't include an composedAssetModelId.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compositeModels.createAssetModelCompositeModel({
    assetModelId: "some example string",
  });
  // TODO: Handle 'response' of type CreateAssetModelCompositeModelResponse
} catch (err) {
  // TODO: Handle 'err' of type CompositeModels.CreateAssetModelCompositeModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compositeModels
  .createAssetModelCompositeModel({ assetModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateAssetModelCompositeModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model this composite model is a part of. |
| <code>ifMatch?</code> | <code>string</code> | The expected current entity tag (ETag) for the asset model’s latest or active version (specified using matchForVersionType). The create request is rejected if the tag does not match the latest or active version's current entity tag. See Optimistic locking for asset model writes in the IoT SiteWise User Guide. |
| <code>ifNoneMatch?</code> | <code>string</code> | Accepts * to reject the create request if an active version (specified using matchForVersionType as ACTIVE) already exists for the asset model. |
| <code>matchForVersionType?</code> | <code>[MatchForVersionType](src/models/match-for-version-type.ts)</code> | Specifies the asset model version type (LATEST or ACTIVE) used in conjunction with If-Match or If-None-Match headers to determine the target ETag for the create operation. |
| <code>body?</code> | <code>[AssetModelsCompositeModelsRequest](src/models/asset-models-composite-models-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compositeModels.createAssetModelCompositeModel(request)`

- **OnSuccess**: <code>[CreateAssetModelCompositeModelResponse](src/models/create-asset-model-composite-model-response.ts)</code>
- **OnError**: throws <code>[CompositeModels.CreateAssetModelCompositeModelError](src/resources/composite-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compositeModels.createAssetModelCompositeModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateAssetModelCompositeModelResponse, CompositeModels.CreateAssetModelCompositeModelError&gt;</code>, with `result.value` of type <code>[CreateAssetModelCompositeModelResponse](src/models/create-asset-model-composite-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteAssetModelCompositeModel(request: CompositeModels.DeleteAssetModelCompositeModelRequest, options?: RequestOptions): ApiPromise&lt;DeleteAssetModelCompositeModelResponse, CompositeModels.DeleteAssetModelCompositeModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a composite model. This action can't be undone. You must delete all assets created from a composite model before you can delete the model. Also, you can't delete a composite model if a parent asset model exists that contains a property formula expression that depends on the asset model that you want to delete. For more information, see Deleting assets and models in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compositeModels.deleteAssetModelCompositeModel({
    assetModelId: "some example string",
    assetModelCompositeModelId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteAssetModelCompositeModelResponse
} catch (err) {
  // TODO: Handle 'err' of type CompositeModels.DeleteAssetModelCompositeModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compositeModels
  .deleteAssetModelCompositeModel({
    assetModelId: "some example string",
    assetModelCompositeModelId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteAssetModelCompositeModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model, in UUID format. |
| <code>assetModelCompositeModelId</code> | <code>string</code> | The ID of a composite model on this asset model. |
| <code>clientToken?</code> | <code>string</code> | A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required. |
| <code>ifMatch?</code> | <code>string</code> | The expected current entity tag (ETag) for the asset model’s latest or active version (specified using matchForVersionType). The delete request is rejected if the tag does not match the latest or active version's current entity tag. See Optimistic locking for asset model writes in the IoT SiteWise User Guide. |
| <code>ifNoneMatch?</code> | <code>string</code> | Accepts * to reject the delete request if an active version (specified using matchForVersionType as ACTIVE) already exists for the asset model. |
| <code>matchForVersionType?</code> | <code>[MatchForVersionType](src/models/match-for-version-type.ts)</code> | Specifies the asset model version type (LATEST or ACTIVE) used in conjunction with If-Match or If-None-Match headers to determine the target ETag for the delete operation. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compositeModels.deleteAssetModelCompositeModel(request)`

- **OnSuccess**: <code>[DeleteAssetModelCompositeModelResponse](src/models/delete-asset-model-composite-model-response.ts)</code>
- **OnError**: throws <code>[CompositeModels.DeleteAssetModelCompositeModelError](src/resources/composite-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compositeModels.deleteAssetModelCompositeModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteAssetModelCompositeModelResponse, CompositeModels.DeleteAssetModelCompositeModelError&gt;</code>, with `result.value` of type <code>[DeleteAssetModelCompositeModelResponse](src/models/delete-asset-model-composite-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAssetCompositeModel(request: CompositeModels.DescribeAssetCompositeModelRequest, options?: RequestOptions): ApiPromise&lt;DescribeAssetCompositeModelResponse, CompositeModels.DescribeAssetCompositeModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an asset composite model (also known as an asset component). An AssetCompositeModel is an instance of an AssetModelCompositeModel. If you want to see information about the model this is based on, call DescribeAssetModelCompositeModel.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compositeModels.describeAssetCompositeModel({
    assetId: "some example string",
    assetCompositeModelId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeAssetCompositeModelResponse
} catch (err) {
  // TODO: Handle 'err' of type CompositeModels.DescribeAssetCompositeModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compositeModels
  .describeAssetCompositeModel({
    assetId: "some example string",
    assetCompositeModelId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAssetCompositeModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>assetCompositeModelId</code> | <code>string</code> | The ID of a composite model on this asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compositeModels.describeAssetCompositeModel(request)`

- **OnSuccess**: <code>[DescribeAssetCompositeModelResponse](src/models/describe-asset-composite-model-response.ts)</code>
- **OnError**: throws <code>[CompositeModels.DescribeAssetCompositeModelError](src/resources/composite-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compositeModels.describeAssetCompositeModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAssetCompositeModelResponse, CompositeModels.DescribeAssetCompositeModelError&gt;</code>, with `result.value` of type <code>[DescribeAssetCompositeModelResponse](src/models/describe-asset-composite-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAssetModelCompositeModel(request: CompositeModels.DescribeAssetModelCompositeModelRequest, options?: RequestOptions): ApiPromise&lt;DescribeAssetModelCompositeModelResponse, CompositeModels.DescribeAssetModelCompositeModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an asset model composite model (also known as an asset model component). For more information, see Custom composite models (Components) in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compositeModels.describeAssetModelCompositeModel({
    assetModelId: "some example string",
    assetModelCompositeModelId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeAssetModelCompositeModelResponse
} catch (err) {
  // TODO: Handle 'err' of type CompositeModels.DescribeAssetModelCompositeModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compositeModels
  .describeAssetModelCompositeModel({
    assetModelId: "some example string",
    assetModelCompositeModelId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAssetModelCompositeModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>assetModelCompositeModelId</code> | <code>string</code> | The ID of a composite model on this asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>assetModelVersion?</code> | <code>string</code> | The version alias that specifies the latest or active version of the asset model. The details are returned in the response. The default value is LATEST. See Asset model versions in the IoT SiteWise User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compositeModels.describeAssetModelCompositeModel(request)`

- **OnSuccess**: <code>[DescribeAssetModelCompositeModelResponse](src/models/describe-asset-model-composite-model-response.ts)</code>
- **OnError**: throws <code>[CompositeModels.DescribeAssetModelCompositeModelError](src/resources/composite-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compositeModels.describeAssetModelCompositeModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAssetModelCompositeModelResponse, CompositeModels.DescribeAssetModelCompositeModelError&gt;</code>, with `result.value` of type <code>[DescribeAssetModelCompositeModelResponse](src/models/describe-asset-model-composite-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetModelCompositeModels(request: CompositeModels.ListAssetModelCompositeModelsRequest, options?: RequestOptions): ApiPromise&lt;ListAssetModelCompositeModelsResponse, CompositeModels.ListAssetModelCompositeModelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of composite models associated with the asset model

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compositeModels.listAssetModelCompositeModels({
    assetModelId: "some example string",
  });
  // TODO: Handle 'response' of type ListAssetModelCompositeModelsResponse
} catch (err) {
  // TODO: Handle 'err' of type CompositeModels.ListAssetModelCompositeModelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compositeModels
  .listAssetModelCompositeModels({ assetModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetModelCompositeModelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |
| <code>assetModelVersion?</code> | <code>string</code> | The version alias that specifies the latest or active version of the asset model. The details are returned in the response. The default value is LATEST. See Asset model versions in the IoT SiteWise User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compositeModels.listAssetModelCompositeModels(request)`

- **OnSuccess**: <code>[ListAssetModelCompositeModelsResponse](src/models/list-asset-model-composite-models-response.ts)</code>
- **OnError**: throws <code>[CompositeModels.ListAssetModelCompositeModelsError](src/resources/composite-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compositeModels.listAssetModelCompositeModels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetModelCompositeModelsResponse, CompositeModels.ListAssetModelCompositeModelsError&gt;</code>, with `result.value` of type <code>[ListAssetModelCompositeModelsResponse](src/models/list-asset-model-composite-models-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssetModelCompositeModel(request: CompositeModels.UpdateAssetModelCompositeModelRequest, options?: RequestOptions): ApiPromise&lt;UpdateAssetModelCompositeModelResponse, CompositeModels.UpdateAssetModelCompositeModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a composite model and all of the assets that were created from the model. Each asset created from the model inherits the updated asset model's property and hierarchy definitions. For more information, see Updating assets and models in the IoT SiteWise User Guide. If you remove a property from a composite asset model, IoT SiteWise deletes all previous data for that property. You can’t change the type or data type of an existing property. To replace an existing composite asset model property with a new one with the same name, do the following: Submit an UpdateAssetModelCompositeModel request with the entire existing property removed. Submit a second UpdateAssetModelCompositeModel request that includes the new property. The new asset property will have the same name as the previous one and IoT SiteWise will generate a new unique id.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.compositeModels.updateAssetModelCompositeModel({
    assetModelId: "some example string",
    assetModelCompositeModelId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateAssetModelCompositeModelResponse
} catch (err) {
  // TODO: Handle 'err' of type CompositeModels.UpdateAssetModelCompositeModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.compositeModels
  .updateAssetModelCompositeModel({
    assetModelId: "some example string",
    assetModelCompositeModelId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateAssetModelCompositeModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model, in UUID format. |
| <code>assetModelCompositeModelId</code> | <code>string</code> | The ID of a composite model on this asset model. |
| <code>ifMatch?</code> | <code>string</code> | The expected current entity tag (ETag) for the asset model’s latest or active version (specified using matchForVersionType). The update request is rejected if the tag does not match the latest or active version's current entity tag. See Optimistic locking for asset model writes in the IoT SiteWise User Guide. |
| <code>ifNoneMatch?</code> | <code>string</code> | Accepts * to reject the update request if an active version (specified using matchForVersionType as ACTIVE) already exists for the asset model. |
| <code>matchForVersionType?</code> | <code>[MatchForVersionType](src/models/match-for-version-type.ts)</code> | Specifies the asset model version type (LATEST or ACTIVE) used in conjunction with If-Match or If-None-Match headers to determine the target ETag for the update operation. |
| <code>body?</code> | <code>[AssetModelsCompositeModelsRequestUpdateAssetModelCompositeModel](src/models/asset-models-composite-models-request-update-asset-model-composite-model.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.compositeModels.updateAssetModelCompositeModel(request)`

- **OnSuccess**: <code>[UpdateAssetModelCompositeModelResponse](src/models/update-asset-model-composite-model-response.ts)</code>
- **OnError**: throws <code>[CompositeModels.UpdateAssetModelCompositeModelError](src/resources/composite-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.compositeModels.updateAssetModelCompositeModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateAssetModelCompositeModelResponse, CompositeModels.UpdateAssetModelCompositeModelError&gt;</code>, with `result.value` of type <code>[UpdateAssetModelCompositeModelResponse](src/models/update-asset-model-composite-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## ComputationModels

> Source: [ComputationModels](src/resources/computation-models.ts)

<details>
<summary><code>createComputationModel(request?: ComputationModels.CreateComputationModelRequest, options?: RequestOptions): ApiPromise&lt;CreateComputationModelResponse, ComputationModels.CreateComputationModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Create a computation model with a configuration and data binding.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.computationModels.createComputationModel();
  // TODO: Handle 'response' of type CreateComputationModelResponse
} catch (err) {
  // TODO: Handle 'err' of type ComputationModels.CreateComputationModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.computationModels.createComputationModel().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateComputationModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ComputationModelsRequest](src/models/computation-models-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.computationModels.createComputationModel(request)`

- **OnSuccess**: <code>[CreateComputationModelResponse](src/models/create-computation-model-response.ts)</code>
- **OnError**: throws <code>[ComputationModels.CreateComputationModelError](src/resources/computation-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.computationModels.createComputationModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateComputationModelResponse, ComputationModels.CreateComputationModelError&gt;</code>, with `result.value` of type <code>[CreateComputationModelResponse](src/models/create-computation-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteComputationModel(request: ComputationModels.DeleteComputationModelRequest, options?: RequestOptions): ApiPromise&lt;DeleteComputationModelResponse, ComputationModels.DeleteComputationModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a computation model. This action can't be undone.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.computationModels.deleteComputationModel({
    computationModelId: "some example string",
  });
  // TODO: Handle 'response' of type DeleteComputationModelResponse
} catch (err) {
  // TODO: Handle 'err' of type ComputationModels.DeleteComputationModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.computationModels
  .deleteComputationModel({ computationModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteComputationModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>computationModelId</code> | <code>string</code> | The ID of the computation model. |
| <code>clientToken?</code> | <code>string</code> | A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.computationModels.deleteComputationModel(request)`

- **OnSuccess**: <code>[DeleteComputationModelResponse](src/models/delete-computation-model-response.ts)</code>
- **OnError**: throws <code>[ComputationModels.DeleteComputationModelError](src/resources/computation-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.computationModels.deleteComputationModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteComputationModelResponse, ComputationModels.DeleteComputationModelError&gt;</code>, with `result.value` of type <code>[DeleteComputationModelResponse](src/models/delete-computation-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeComputationModel(request: ComputationModels.DescribeComputationModelRequest, options?: RequestOptions): ApiPromise&lt;DescribeComputationModelResponse, ComputationModels.DescribeComputationModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a computation model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.computationModels.describeComputationModel({
    computationModelId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeComputationModelResponse
} catch (err) {
  // TODO: Handle 'err' of type ComputationModels.DescribeComputationModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.computationModels
  .describeComputationModel({ computationModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeComputationModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>computationModelId</code> | <code>string</code> | The ID of the computation model. |
| <code>computationModelVersion?</code> | <code>string</code> | The version of the computation model. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.computationModels.describeComputationModel(request)`

- **OnSuccess**: <code>[DescribeComputationModelResponse](src/models/describe-computation-model-response.ts)</code>
- **OnError**: throws <code>[ComputationModels.DescribeComputationModelError](src/resources/computation-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.computationModels.describeComputationModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeComputationModelResponse, ComputationModels.DescribeComputationModelError&gt;</code>, with `result.value` of type <code>[DescribeComputationModelResponse](src/models/describe-computation-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComputationModelDataBindingUsages(request?: ComputationModels.ListComputationModelDataBindingUsagesRequest, options?: RequestOptions): ApiPromise&lt;ListComputationModelDataBindingUsagesResponse, ComputationModels.ListComputationModelDataBindingUsagesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all data binding usages for computation models. This allows to identify where specific data bindings are being utilized across the computation models. This track dependencies between data sources and computation models.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.computationModels.listComputationModelDataBindingUsages();
  // TODO: Handle 'response' of type ListComputationModelDataBindingUsagesResponse
} catch (err) {
  // TODO: Handle 'err' of type ComputationModels.ListComputationModelDataBindingUsagesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.computationModels.listComputationModelDataBindingUsages().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListComputationModelDataBindingUsagesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ComputationModelsDataBindingUsagesRequest](src/models/computation-models-data-binding-usages-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.computationModels.listComputationModelDataBindingUsages(request)`

- **OnSuccess**: <code>[ListComputationModelDataBindingUsagesResponse](src/models/list-computation-model-data-binding-usages-response.ts)</code>
- **OnError**: throws <code>[ComputationModels.ListComputationModelDataBindingUsagesError](src/resources/computation-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.computationModels.listComputationModelDataBindingUsages(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListComputationModelDataBindingUsagesResponse, ComputationModels.ListComputationModelDataBindingUsagesError&gt;</code>, with `result.value` of type <code>[ListComputationModelDataBindingUsagesResponse](src/models/list-computation-model-data-binding-usages-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComputationModels(request?: ComputationModels.ListComputationModelsRequest, options?: RequestOptions): ApiPromise&lt;ListComputationModelsResponse, ComputationModels.ListComputationModelsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of summaries of all computation models.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.computationModels.listComputationModels();
  // TODO: Handle 'response' of type ListComputationModelsResponse
} catch (err) {
  // TODO: Handle 'err' of type ComputationModels.ListComputationModelsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.computationModels.listComputationModels().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListComputationModelsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>computationModelType?</code> | <code>[ComputationModelType](src/models/computation-model-type.ts)</code> | The type of computation model. If a computationModelType is not provided, all types of computation models are returned. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.computationModels.listComputationModels(request)`

- **OnSuccess**: <code>[ListComputationModelsResponse](src/models/list-computation-models-response.ts)</code>
- **OnError**: throws <code>[ComputationModels.ListComputationModelsError](src/resources/computation-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.computationModels.listComputationModels(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListComputationModelsResponse, ComputationModels.ListComputationModelsError&gt;</code>, with `result.value` of type <code>[ListComputationModelsResponse](src/models/list-computation-models-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateComputationModel(request: ComputationModels.UpdateComputationModelRequest, options?: RequestOptions): ApiPromise&lt;UpdateComputationModelResponse, ComputationModels.UpdateComputationModelError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates the computation model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.computationModels.updateComputationModel({
    computationModelId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateComputationModelResponse
} catch (err) {
  // TODO: Handle 'err' of type ComputationModels.UpdateComputationModelError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.computationModels
  .updateComputationModel({ computationModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateComputationModelResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>computationModelId</code> | <code>string</code> | The ID of the computation model. |
| <code>body?</code> | <code>[ComputationModelsRequestUpdateComputationModel](src/models/computation-models-request-update-computation-model.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.computationModels.updateComputationModel(request)`

- **OnSuccess**: <code>[UpdateComputationModelResponse](src/models/update-computation-model-response.ts)</code>
- **OnError**: throws <code>[ComputationModels.UpdateComputationModelError](src/resources/computation-models.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.computationModels.updateComputationModel(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateComputationModelResponse, ComputationModels.UpdateComputationModelError&gt;</code>, with `result.value` of type <code>[UpdateComputationModelResponse](src/models/update-computation-model-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Configuration

> Source: [Configuration](src/resources/configuration.ts)

<details>
<summary><code>describeDefaultEncryptionConfiguration(options?: RequestOptions): ApiPromise&lt;DescribeDefaultEncryptionConfigurationResponse, Configuration.DescribeDefaultEncryptionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the default encryption configuration for the Amazon Web Services account in the default or specified Region. For more information, see Key management in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuration.describeDefaultEncryptionConfiguration();
  // TODO: Handle 'response' of type DescribeDefaultEncryptionConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Configuration.DescribeDefaultEncryptionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuration.describeDefaultEncryptionConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDefaultEncryptionConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuration.describeDefaultEncryptionConfiguration()`

- **OnSuccess**: <code>[DescribeDefaultEncryptionConfigurationResponse](src/models/describe-default-encryption-configuration-response.ts)</code>
- **OnError**: throws <code>[Configuration.DescribeDefaultEncryptionConfigurationError](src/resources/configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuration.describeDefaultEncryptionConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDefaultEncryptionConfigurationResponse, Configuration.DescribeDefaultEncryptionConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeDefaultEncryptionConfigurationResponse](src/models/describe-default-encryption-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeStorageConfiguration(options?: RequestOptions): ApiPromise&lt;DescribeStorageConfigurationResponse, Configuration.DescribeStorageConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the storage configuration for IoT SiteWise.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuration.describeStorageConfiguration();
  // TODO: Handle 'response' of type DescribeStorageConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Configuration.DescribeStorageConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuration.describeStorageConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeStorageConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuration.describeStorageConfiguration()`

- **OnSuccess**: <code>[DescribeStorageConfigurationResponse](src/models/describe-storage-configuration-response.ts)</code>
- **OnError**: throws <code>[Configuration.DescribeStorageConfigurationError](src/resources/configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuration.describeStorageConfiguration().asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeStorageConfigurationResponse, Configuration.DescribeStorageConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeStorageConfigurationResponse](src/models/describe-storage-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putDefaultEncryptionConfiguration(request?: Configuration.PutDefaultEncryptionConfigurationRequest, options?: RequestOptions): ApiPromise&lt;PutDefaultEncryptionConfigurationResponse, Configuration.PutDefaultEncryptionConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets the default encryption configuration for the Amazon Web Services account. For more information, see Key management in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuration.putDefaultEncryptionConfiguration();
  // TODO: Handle 'response' of type PutDefaultEncryptionConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Configuration.PutDefaultEncryptionConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuration.putDefaultEncryptionConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutDefaultEncryptionConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConfigurationAccountEncryptionRequest](src/models/configuration-account-encryption-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuration.putDefaultEncryptionConfiguration(request)`

- **OnSuccess**: <code>[PutDefaultEncryptionConfigurationResponse](src/models/put-default-encryption-configuration-response.ts)</code>
- **OnError**: throws <code>[Configuration.PutDefaultEncryptionConfigurationError](src/resources/configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuration.putDefaultEncryptionConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutDefaultEncryptionConfigurationResponse, Configuration.PutDefaultEncryptionConfigurationError&gt;</code>, with `result.value` of type <code>[PutDefaultEncryptionConfigurationResponse](src/models/put-default-encryption-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putStorageConfiguration(request?: Configuration.PutStorageConfigurationRequest, options?: RequestOptions): ApiPromise&lt;PutStorageConfigurationResponse, Configuration.PutStorageConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Configures storage settings for IoT SiteWise.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.configuration.putStorageConfiguration();
  // TODO: Handle 'response' of type PutStorageConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Configuration.PutStorageConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.configuration.putStorageConfiguration().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type PutStorageConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ConfigurationAccountStorageRequest](src/models/configuration-account-storage-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.configuration.putStorageConfiguration(request)`

- **OnSuccess**: <code>[PutStorageConfigurationResponse](src/models/put-storage-configuration-response.ts)</code>
- **OnError**: throws <code>[Configuration.PutStorageConfigurationError](src/resources/configuration.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.configuration.putStorageConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;PutStorageConfigurationResponse, Configuration.PutStorageConfigurationError&gt;</code>, with `result.value` of type <code>[PutStorageConfigurationResponse](src/models/put-storage-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Dashboards

> Source: [Dashboards](src/resources/dashboards.ts)

<details>
<summary><code>createDashboard(request?: Dashboards.CreateDashboardRequest, options?: RequestOptions): ApiPromise&lt;CreateDashboardResponse, Dashboards.CreateDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Creates a dashboard in an IoT SiteWise Monitor project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dashboards.createDashboard();
  // TODO: Handle 'response' of type CreateDashboardResponse
} catch (err) {
  // TODO: Handle 'err' of type Dashboards.CreateDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboards.createDashboard().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDashboardResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DashboardsRequest](src/models/dashboards-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboards.createDashboard(request)`

- **OnSuccess**: <code>[CreateDashboardResponse](src/models/create-dashboard-response.ts)</code>
- **OnError**: throws <code>[Dashboards.CreateDashboardError](src/resources/dashboards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboards.createDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDashboardResponse, Dashboards.CreateDashboardError&gt;</code>, with `result.value` of type <code>[CreateDashboardResponse](src/models/create-dashboard-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDashboard(request: Dashboards.DeleteDashboardRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Dashboards.DeleteDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a dashboard from IoT SiteWise Monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dashboards.deleteDashboard({ dashboardId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Dashboards.DeleteDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboards.deleteDashboard({ dashboardId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dashboardId</code> | <code>string</code> | The ID of the dashboard to delete. |
| <code>clientToken?</code> | <code>string</code> | A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboards.deleteDashboard(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Dashboards.DeleteDashboardError](src/resources/dashboards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboards.deleteDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Dashboards.DeleteDashboardError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDashboard(request: Dashboards.DescribeDashboardRequest, options?: RequestOptions): ApiPromise&lt;DescribeDashboardResponse, Dashboards.DescribeDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a dashboard.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dashboards.describeDashboard({ dashboardId: "some example string" });
  // TODO: Handle 'response' of type DescribeDashboardResponse
} catch (err) {
  // TODO: Handle 'err' of type Dashboards.DescribeDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboards
  .describeDashboard({ dashboardId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDashboardResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dashboardId</code> | <code>string</code> | The ID of the dashboard. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboards.describeDashboard(request)`

- **OnSuccess**: <code>[DescribeDashboardResponse](src/models/describe-dashboard-response.ts)</code>
- **OnError**: throws <code>[Dashboards.DescribeDashboardError](src/resources/dashboards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboards.describeDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDashboardResponse, Dashboards.DescribeDashboardError&gt;</code>, with `result.value` of type <code>[DescribeDashboardResponse](src/models/describe-dashboard-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDashboards(request: Dashboards.ListDashboardsRequest, options?: RequestOptions): ApiPromise&lt;ListDashboardsResponse, Dashboards.ListDashboardsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of dashboards for an IoT SiteWise Monitor project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dashboards.listDashboards({ projectId: "some example string" });
  // TODO: Handle 'response' of type ListDashboardsResponse
} catch (err) {
  // TODO: Handle 'err' of type Dashboards.ListDashboardsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboards.listDashboards({ projectId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDashboardsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>projectId</code> | <code>string</code> | The ID of the project. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboards.listDashboards(request)`

- **OnSuccess**: <code>[ListDashboardsResponse](src/models/list-dashboards-response.ts)</code>
- **OnError**: throws <code>[Dashboards.ListDashboardsError](src/resources/dashboards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboards.listDashboards(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDashboardsResponse, Dashboards.ListDashboardsError&gt;</code>, with `result.value` of type <code>[ListDashboardsResponse](src/models/list-dashboards-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDashboard(request: Dashboards.UpdateDashboardRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Dashboards.UpdateDashboardError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Updates an IoT SiteWise Monitor dashboard.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dashboards.updateDashboard({ dashboardId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Dashboards.UpdateDashboardError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dashboards.updateDashboard({ dashboardId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>dashboardId</code> | <code>string</code> | The ID of the dashboard to update. |
| <code>body?</code> | <code>[DashboardsRequestUpdateDashboard](src/models/dashboards-request-update-dashboard.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dashboards.updateDashboard(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Dashboards.UpdateDashboardError](src/resources/dashboards.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dashboards.updateDashboard(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Dashboards.UpdateDashboardError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DataSegments

> Source: [DataSegments](src/resources/data-segments.ts)

<details>
<summary><code>batchAssociateDataSegmentsToDataset(request: DataSegments.BatchAssociateDataSegmentsToDatasetRequest, options?: RequestOptions): ApiPromise&lt;BatchAssociateDataSegmentsToDatasetResponse, DataSegments.BatchAssociateDataSegmentsToDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a batch of data segments with a curated dataset. Data segments are time-bounded slices of time series data selected from source session datasets. Data segments that belong to the same time series can't overlap in time, regardless of which dataset they belong to.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSegments.batchAssociateDataSegmentsToDataset({
    datasetId: "some example string",
  });
  // TODO: Handle 'response' of type BatchAssociateDataSegmentsToDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSegments.BatchAssociateDataSegmentsToDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSegments
  .batchAssociateDataSegmentsToDataset({ datasetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchAssociateDataSegmentsToDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datasetId</code> | <code>string</code> | The ID of the curated dataset to associate data segments with. |
| <code>body?</code> | <code>[DatasetsDataSegmentsAssociateRequest](src/models/datasets-data-segments-associate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSegments.batchAssociateDataSegmentsToDataset(request)`

- **OnSuccess**: <code>[BatchAssociateDataSegmentsToDatasetResponse](src/models/batch-associate-data-segments-to-dataset-response.ts)</code>
- **OnError**: throws <code>[DataSegments.BatchAssociateDataSegmentsToDatasetError](src/resources/data-segments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSegments.batchAssociateDataSegmentsToDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchAssociateDataSegmentsToDatasetResponse, DataSegments.BatchAssociateDataSegmentsToDatasetError&gt;</code>, with `result.value` of type <code>[BatchAssociateDataSegmentsToDatasetResponse](src/models/batch-associate-data-segments-to-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDeleteDatasetDataSegments(request: DataSegments.BatchDeleteDatasetDataSegmentsRequest, options?: RequestOptions): ApiPromise&lt;BatchDeleteDatasetDataSegmentsResponse, DataSegments.BatchDeleteDatasetDataSegmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a batch of data segments from a session dataset. Deleting a data segment deletes the underlying time series data for the segment's time range.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSegments.batchDeleteDatasetDataSegments({
    datasetId: "some example string",
  });
  // TODO: Handle 'response' of type BatchDeleteDatasetDataSegmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSegments.BatchDeleteDatasetDataSegmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSegments
  .batchDeleteDatasetDataSegments({ datasetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDeleteDatasetDataSegmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datasetId</code> | <code>string</code> | The ID of the session dataset from which to delete data segments. |
| <code>body?</code> | <code>[DatasetsDataSegmentsBatchDeleteRequest](src/models/datasets-data-segments-batch-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSegments.batchDeleteDatasetDataSegments(request)`

- **OnSuccess**: <code>[BatchDeleteDatasetDataSegmentsResponse](src/models/batch-delete-dataset-data-segments-response.ts)</code>
- **OnError**: throws <code>[DataSegments.BatchDeleteDatasetDataSegmentsError](src/resources/data-segments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSegments.batchDeleteDatasetDataSegments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDeleteDatasetDataSegmentsResponse, DataSegments.BatchDeleteDatasetDataSegmentsError&gt;</code>, with `result.value` of type <code>[BatchDeleteDatasetDataSegmentsResponse](src/models/batch-delete-dataset-data-segments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDisassociateDataSegmentsFromDataset(request: DataSegments.BatchDisassociateDataSegmentsFromDatasetRequest, options?: RequestOptions): ApiPromise&lt;BatchDisassociateDataSegmentsFromDatasetResponse, DataSegments.BatchDisassociateDataSegmentsFromDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a batch of data segments from a curated dataset. Disassociating a data segment doesn't delete the underlying data in the source session dataset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSegments.batchDisassociateDataSegmentsFromDataset({
    datasetId: "some example string",
  });
  // TODO: Handle 'response' of type BatchDisassociateDataSegmentsFromDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSegments.BatchDisassociateDataSegmentsFromDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSegments
  .batchDisassociateDataSegmentsFromDataset({ datasetId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDisassociateDataSegmentsFromDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datasetId</code> | <code>string</code> | The ID of the curated dataset to disassociate data segments from. |
| <code>body?</code> | <code>[DatasetsDataSegmentsDisassociateRequest](src/models/datasets-data-segments-disassociate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSegments.batchDisassociateDataSegmentsFromDataset(request)`

- **OnSuccess**: <code>[BatchDisassociateDataSegmentsFromDatasetResponse](src/models/batch-disassociate-data-segments-from-dataset-response.ts)</code>
- **OnError**: throws <code>[DataSegments.BatchDisassociateDataSegmentsFromDatasetError](src/resources/data-segments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSegments.batchDisassociateDataSegmentsFromDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDisassociateDataSegmentsFromDatasetResponse, DataSegments.BatchDisassociateDataSegmentsFromDatasetError&gt;</code>, with `result.value` of type <code>[BatchDisassociateDataSegmentsFromDatasetResponse](src/models/batch-disassociate-data-segments-from-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatasetDataSegments(request: DataSegments.ListDatasetDataSegmentsRequest, options?: RequestOptions): ApiPromise&lt;ListDatasetDataSegmentsResponse, DataSegments.ListDatasetDataSegmentsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of data segments associated with a dataset. Use the nextToken parameter to retrieve additional results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.dataSegments.listDatasetDataSegments({
    datasetId: "some example string",
    workspaceName: "some example string",
  });
  // TODO: Handle 'response' of type ListDatasetDataSegmentsResponse
} catch (err) {
  // TODO: Handle 'err' of type DataSegments.ListDatasetDataSegmentsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.dataSegments
  .listDatasetDataSegments({ datasetId: "some example string", workspaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDatasetDataSegmentsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datasetId</code> | <code>string</code> | The ID of the dataset. |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace that contains the dataset. |
| <code>datasetVersion?</code> | <code>string</code> | The version of the dataset to list data segments for. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.dataSegments.listDatasetDataSegments(request)`

- **OnSuccess**: <code>[ListDatasetDataSegmentsResponse](src/models/list-dataset-data-segments-response.ts)</code>
- **OnError**: throws <code>[DataSegments.ListDatasetDataSegmentsError](src/resources/data-segments.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.dataSegments.listDatasetDataSegments(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDatasetDataSegmentsResponse, DataSegments.ListDatasetDataSegmentsError&gt;</code>, with `result.value` of type <code>[ListDatasetDataSegmentsResponse](src/models/list-dataset-data-segments-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## DatasetExportJobs

> Source: [DatasetExportJobs](src/resources/dataset-export-jobs.ts)

<details>
<summary><code>createDatasetExportJob(request: DatasetExportJobs.CreateDatasetExportJobRequest, options?: RequestOptions): ApiPromise&lt;CreateDatasetExportJobResponse, DatasetExportJobs.CreateDatasetExportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an asynchronous job that exports dataset and time-series data from a workspace to Amazon S3. The operation returns a jobId immediately; poll DescribeDatasetExportJob to track progress and ListDatasetExportJobs to enumerate a workspace's jobs.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasetExportJobs.createDatasetExportJob({
    workspaceName: "some example string",
  });
  // TODO: Handle 'response' of type CreateDatasetExportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type DatasetExportJobs.CreateDatasetExportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasetExportJobs
  .createDatasetExportJob({ workspaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDatasetExportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace in which to create the dataset export job. |
| <code>body?</code> | <code>[WorkspacesDatasetExportJobsRequest](src/models/workspaces-dataset-export-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasetExportJobs.createDatasetExportJob(request)`

- **OnSuccess**: <code>[CreateDatasetExportJobResponse](src/models/create-dataset-export-job-response.ts)</code>
- **OnError**: throws <code>[DatasetExportJobs.CreateDatasetExportJobError](src/resources/dataset-export-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasetExportJobs.createDatasetExportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDatasetExportJobResponse, DatasetExportJobs.CreateDatasetExportJobError&gt;</code>, with `result.value` of type <code>[CreateDatasetExportJobResponse](src/models/create-dataset-export-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDatasetExportJob(request: DatasetExportJobs.DescribeDatasetExportJobRequest, options?: RequestOptions): ApiPromise&lt;DescribeDatasetExportJobResponse, DatasetExportJobs.DescribeDatasetExportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a dataset export job.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasetExportJobs.describeDatasetExportJob({
    workspaceName: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeDatasetExportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type DatasetExportJobs.DescribeDatasetExportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasetExportJobs
  .describeDatasetExportJob({ workspaceName: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDatasetExportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace that contains the dataset export job. |
| <code>jobId</code> | <code>string</code> | The unique identifier for the dataset export job. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasetExportJobs.describeDatasetExportJob(request)`

- **OnSuccess**: <code>[DescribeDatasetExportJobResponse](src/models/describe-dataset-export-job-response.ts)</code>
- **OnError**: throws <code>[DatasetExportJobs.DescribeDatasetExportJobError](src/resources/dataset-export-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasetExportJobs.describeDatasetExportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDatasetExportJobResponse, DatasetExportJobs.DescribeDatasetExportJobError&gt;</code>, with `result.value` of type <code>[DescribeDatasetExportJobResponse](src/models/describe-dataset-export-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatasetExportJobs(request: DatasetExportJobs.ListDatasetExportJobsRequest, options?: RequestOptions): ApiPromise&lt;ListDatasetExportJobsResponse, DatasetExportJobs.ListDatasetExportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of dataset export jobs for a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasetExportJobs.listDatasetExportJobs({
    workspaceName: "some example string",
  });
  // TODO: Handle 'response' of type ListDatasetExportJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type DatasetExportJobs.ListDatasetExportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasetExportJobs
  .listDatasetExportJobs({ workspaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDatasetExportJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace whose dataset export jobs should be listed. |
| <code>filter?</code> | <code>[FilterAwsIoTSiteWiseDatasetExportJobsApi](src/models/filter-aws-io-tsite-wise-dataset-export-jobs-api.ts)</code> | The optional filter that returns only jobs matching the given filter value. Defaults to ALL. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasetExportJobs.listDatasetExportJobs(request)`

- **OnSuccess**: <code>[ListDatasetExportJobsResponse](src/models/list-dataset-export-jobs-response.ts)</code>
- **OnError**: throws <code>[DatasetExportJobs.ListDatasetExportJobsError](src/resources/dataset-export-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasetExportJobs.listDatasetExportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDatasetExportJobsResponse, DatasetExportJobs.ListDatasetExportJobsError&gt;</code>, with `result.value` of type <code>[ListDatasetExportJobsResponse](src/models/list-dataset-export-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Datasets

> Source: [Datasets](src/resources/datasets.ts)

<details>
<summary><code>createDataset(request?: Datasets.CreateDatasetRequest, options?: RequestOptions): ApiPromise&lt;CreateDatasetResponse, Datasets.CreateDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a dataset. Session and curated datasets are created in a workspace. A session dataset contains data segments of time series data, and a curated dataset curates data segments selected from source session datasets. A dataset that connects to an external datasource is created outside of a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.createDataset();
  // TODO: Handle 'response' of type CreateDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.CreateDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.createDataset().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[DatasetsRequest](src/models/datasets-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.createDataset(request)`

- **OnSuccess**: <code>[CreateDatasetResponse](src/models/create-dataset-response.ts)</code>
- **OnError**: throws <code>[Datasets.CreateDatasetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.createDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateDatasetResponse, Datasets.CreateDatasetError&gt;</code>, with `result.value` of type <code>[CreateDatasetResponse](src/models/create-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteDataset(request: Datasets.DeleteDatasetRequest, options?: RequestOptions): ApiPromise&lt;DeleteDatasetResponse, Datasets.DeleteDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a dataset. This can't be undone. Deleting a session dataset also deletes the underlying time series data in the session. You can't delete a session dataset while a curated dataset references its data segments. First delete the curated dataset or disassociate the data segments. Deleting a curated dataset doesn't delete the underlying data in the source session datasets.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.deleteDataset({ datasetId: "some example string" });
  // TODO: Handle 'response' of type DeleteDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.DeleteDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.deleteDataset({ datasetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datasetId</code> | <code>string</code> | The ID of the dataset. |
| <code>workspaceName?</code> | <code>string</code> | The name of the workspace that contains the dataset. |
| <code>clientToken?</code> | <code>string</code> | A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.deleteDataset(request)`

- **OnSuccess**: <code>[DeleteDatasetResponse](src/models/delete-dataset-response.ts)</code>
- **OnError**: throws <code>[Datasets.DeleteDatasetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.deleteDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteDatasetResponse, Datasets.DeleteDatasetError&gt;</code>, with `result.value` of type <code>[DeleteDatasetResponse](src/models/delete-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeDataset(request: Datasets.DescribeDatasetRequest, options?: RequestOptions): ApiPromise&lt;DescribeDatasetResponse, Datasets.DescribeDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a dataset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.describeDataset({ datasetId: "some example string" });
  // TODO: Handle 'response' of type DescribeDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.DescribeDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.describeDataset({ datasetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datasetId</code> | <code>string</code> | The ID of the dataset. |
| <code>workspaceName?</code> | <code>string</code> | The name of the workspace that contains the dataset. |
| <code>datasetVersion?</code> | <code>string</code> | The version of the dataset. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.describeDataset(request)`

- **OnSuccess**: <code>[DescribeDatasetResponse](src/models/describe-dataset-response.ts)</code>
- **OnError**: throws <code>[Datasets.DescribeDatasetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.describeDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeDatasetResponse, Datasets.DescribeDatasetError&gt;</code>, with `result.value` of type <code>[DescribeDatasetResponse](src/models/describe-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatasets(request: Datasets.ListDatasetsRequest, options?: RequestOptions): ApiPromise&lt;ListDatasetsResponse, Datasets.ListDatasetsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of datasets for a specific target resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.listDatasets({ sourceType: SourceTypeListDatasets.Kendra });
  // TODO: Handle 'response' of type ListDatasetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.ListDatasetsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets
  .listDatasets({ sourceType: SourceTypeListDatasets.Kendra })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDatasetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>sourceType</code> | <code>[SourceTypeListDatasets](src/models/source-type-list-datasets.ts)</code> | The type of data source for the dataset. |
| <code>workspaceName?</code> | <code>string</code> | The name of the workspace to filter datasets by. |
| <code>datasetType?</code> | <code>[DatasetTypeListDatasets](src/models/dataset-type-list-datasets.ts)</code> | The type of dataset to filter by: a session dataset, a curated dataset, or a connection to an external datasource. |
| <code>nextToken?</code> | <code>string</code> | The token for the next set of results, or null if there are no additional results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.listDatasets(request)`

- **OnSuccess**: <code>[ListDatasetsResponse](src/models/list-datasets-response.ts)</code>
- **OnError**: throws <code>[Datasets.ListDatasetsError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.listDatasets(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDatasetsResponse, Datasets.ListDatasetsError&gt;</code>, with `result.value` of type <code>[ListDatasetsResponse](src/models/list-datasets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateDataset(request: Datasets.UpdateDatasetRequest, options?: RequestOptions): ApiPromise&lt;UpdateDatasetResponse, Datasets.UpdateDatasetError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a dataset.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.datasets.updateDataset({ datasetId: "some example string" });
  // TODO: Handle 'response' of type UpdateDatasetResponse
} catch (err) {
  // TODO: Handle 'err' of type Datasets.UpdateDatasetError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.datasets.updateDataset({ datasetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateDatasetResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datasetId</code> | <code>string</code> | The ID of the dataset. |
| <code>body?</code> | <code>[DatasetsRequestUpdateDataset](src/models/datasets-request-update-dataset.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.datasets.updateDataset(request)`

- **OnSuccess**: <code>[UpdateDatasetResponse](src/models/update-dataset-response.ts)</code>
- **OnError**: throws <code>[Datasets.UpdateDatasetError](src/resources/datasets.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.datasets.updateDataset(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateDatasetResponse, Datasets.UpdateDatasetError&gt;</code>, with `result.value` of type <code>[UpdateDatasetResponse](src/models/update-dataset-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## EnrichmentJobs

> Source: [EnrichmentJobs](src/resources/enrichment-jobs.ts)

<details>
<summary><code>createEnrichmentJob(request: EnrichmentJobs.CreateEnrichmentJobRequest, options?: RequestOptions): ApiPromise&lt;CreateEnrichmentJobResponse, EnrichmentJobs.CreateEnrichmentJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates an asynchronous enrichment job to analyze time-series sensor data. The operation returns immediately with job details while processing continues in the background. Idempotency Include a clientToken to make the operation idempotent. If you submit the same request with the same token within the idempotency window, you receive the original job details without creating a duplicate. Prerequisites Before creating a job, ensure: The workspace is in ACTIVE state (not being deleted) You have IAM permissions for the workspace, dataset, and time-series resources You have KMS Decrypt permission on the workspace's customer-managed encryption key No duplicate job (same workspace, dataset, property, and job type) is currently running Workflow Submit the job with configuration specifying which video data to analyze and the time range Capture the jobId from the response Use DescribeEnrichmentJob to monitor progress and check job status When status reaches a terminal state (COMPLETED, FAILED, TIMED_OUT, CANCELLED), check results For COMPLETED jobs, query IoT SiteWise for semantic search on video events Error Handling ConflictingOperationException: A duplicate job is already running for the s

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.enrichmentJobs.createEnrichmentJob({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type CreateEnrichmentJobResponse
} catch (err) {
  // TODO: Handle 'err' of type EnrichmentJobs.CreateEnrichmentJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.enrichmentJobs
  .createEnrichmentJob({ workspaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateEnrichmentJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the IoT SiteWise workspace containing the video data to analyze. |
| <code>body?</code> | <code>[WorkspacesEnrichmentJobsRequest](src/models/workspaces-enrichment-jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.enrichmentJobs.createEnrichmentJob(request)`

- **OnSuccess**: <code>[CreateEnrichmentJobResponse](src/models/create-enrichment-job-response.ts)</code>
- **OnError**: throws <code>[EnrichmentJobs.CreateEnrichmentJobError](src/resources/enrichment-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.enrichmentJobs.createEnrichmentJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateEnrichmentJobResponse, EnrichmentJobs.CreateEnrichmentJobError&gt;</code>, with `result.value` of type <code>[CreateEnrichmentJobResponse](src/models/create-enrichment-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeEnrichmentJob(request: EnrichmentJobs.DescribeEnrichmentJobRequest, options?: RequestOptions): ApiPromise&lt;DescribeEnrichmentJobResponse, EnrichmentJobs.DescribeEnrichmentJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about a specific enrichment job, including its current status, configuration, and timestamps. Use Cases Monitor job progress by checking status updates with DescribeEnrichmentJob Retrieve the complete job configuration submitted during creation Debug failed jobs by examining the failureMessage field Track job lifecycle with creation, update, completion, and cancellation timestamps Status Monitoring Jobs progress through statuses: PENDING → RUNNING → terminal state Terminal states: COMPLETED: Job finished successfully; query IoT SiteWise for semantic search results FAILED: Job encountered an error; check failureMessage for details TIMED_OUT: Job exceeded maximum processing time CANCELLED: Job was cancelled via CancelEnrichmentJob Response Fields The response includes: Current job status and type Full job configuration as originally submitted Lifecycle timestamps (created, updated, completed, cancelled) Failure details if status is FAILED

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.enrichmentJobs.describeEnrichmentJob({
    workspaceName: "some example string",
    jobId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeEnrichmentJobResponse
} catch (err) {
  // TODO: Handle 'err' of type EnrichmentJobs.DescribeEnrichmentJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.enrichmentJobs
  .describeEnrichmentJob({ workspaceName: "some example string", jobId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeEnrichmentJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the IoT SiteWise workspace containing the enrichment job. |
| <code>jobId</code> | <code>string</code> | The unique identifier of the enrichment job to retrieve. This is the jobId returned by CreateEnrichmentJob. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.enrichmentJobs.describeEnrichmentJob(request)`

- **OnSuccess**: <code>[DescribeEnrichmentJobResponse](src/models/describe-enrichment-job-response.ts)</code>
- **OnError**: throws <code>[EnrichmentJobs.DescribeEnrichmentJobError](src/resources/enrichment-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.enrichmentJobs.describeEnrichmentJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeEnrichmentJobResponse, EnrichmentJobs.DescribeEnrichmentJobError&gt;</code>, with `result.value` of type <code>[DescribeEnrichmentJobResponse](src/models/describe-enrichment-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listEnrichmentJobs(request: EnrichmentJobs.ListEnrichmentJobsRequest, options?: RequestOptions): ApiPromise&lt;ListEnrichmentJobsResponse, EnrichmentJobs.ListEnrichmentJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists enrichment jobs within a workspace with optional filtering and pagination. Results are ordered by createdAt timestamp descending (newest first). Filtering Combine filters to narrow results: datasetId: Filter by dataset propertyAlias OR timeSeriesId: Filter by time series (specify one, not both) status: Filter by job status (e.g., RUNNING to find active jobs) jobType: Filter by enrichment type (currently only EVENT_DETECTION) startDate and endDate: Filter by job creation time range Important Constraints You must specify either propertyAlias OR timeSeriesId, but not both Attempting to specify both results in an InvalidRequestException Date filters use ISO 8601 format startDate is exclusive, endDate is inclusive Pagination The operation returns up to maxResults jobs per page (default 50). If more results exist, the response includes a nextToken. Submit this token in a subsequent request to retrieve the next page. Common Use Cases Find all running jobs: Filter by status=RUNNING List recent jobs for a dataset: Filter by datasetId with optional date range Monitor jobs for a specific sensor: Filter by propertyAlias or timeSeriesId Track all event detection jobs: Filter by jobType=EV

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.enrichmentJobs.listEnrichmentJobs({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type ListEnrichmentJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type EnrichmentJobs.ListEnrichmentJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.enrichmentJobs
  .listEnrichmentJobs({ workspaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListEnrichmentJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the IoT SiteWise workspace to list enrichment jobs from. |
| <code>datasetId?</code> | <code>string</code> | Filter jobs by dataset ID. Returns only jobs analyzing data from the specified dataset. |
| <code>propertyAlias?</code> | <code>string</code> | Filter by property alias (human-readable sensor name). Specify either propertyAlias or timeSeriesId, but not both. Returns only jobs analyzing the specified property alias. |
| <code>timeSeriesId?</code> | <code>string</code> | Filter by time series ID (system identifier). Specify either timeSeriesId or propertyAlias, but not both. Returns only jobs analyzing the specified time series. |
| <code>status?</code> | <code>[StatusListEnrichmentJobs](src/models/status-list-enrichment-jobs.ts)</code> | Filter by job status. Returns only jobs in the specified status. Use RUNNING to find active jobs, or FAILED to identify jobs requiring attention. |
| <code>jobType?</code> | <code>[JobType](src/models/job-type.ts)</code> | Filter by enrichment job type. Currently only EVENT_DETECTION is supported. Use this filter to future-proof queries when additional job types are added. |
| <code>startDate?</code> | <code>string</code> | The exclusive start of the date range for filtering jobs by creation time. Jobs created after this timestamp are included. Use ISO 8601 format (e.g., 2024-01-01T00:00:00Z). |
| <code>endDate?</code> | <code>string</code> | The inclusive end of the date range for filtering jobs by creation time. Jobs created on or before this timestamp are included. Use ISO 8601 format (e.g., 2024-01-31T23:59:59Z). |
| <code>maxResults?</code> | <code>number</code> | Maximum number of jobs to return per page. Defaults to 50 if not specified. Use smaller values for faster responses, larger values to reduce API calls. |
| <code>nextToken?</code> | <code>string</code> | Pagination token from a previous ListEnrichmentJobs response. Include this token to retrieve the next page of results. Omit for the first request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.enrichmentJobs.listEnrichmentJobs(request)`

- **OnSuccess**: <code>[ListEnrichmentJobsResponse](src/models/list-enrichment-jobs-response.ts)</code>
- **OnError**: throws <code>[EnrichmentJobs.ListEnrichmentJobsError](src/resources/enrichment-jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.enrichmentJobs.listEnrichmentJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListEnrichmentJobsResponse, EnrichmentJobs.ListEnrichmentJobsError&gt;</code>, with `result.value` of type <code>[ListEnrichmentJobsResponse](src/models/list-enrichment-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Executions

> Source: [Executions](src/resources/executions.ts)

<details>
<summary><code>describeExecution(request: Executions.DescribeExecutionRequest, options?: RequestOptions): ApiPromise&lt;DescribeExecutionResponse, Executions.DescribeExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.executions.describeExecution({ executionId: "some example string" });
  // TODO: Handle 'response' of type DescribeExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Executions.DescribeExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.executions
  .describeExecution({ executionId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>executionId</code> | <code>string</code> | The ID of the execution. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.executions.describeExecution(request)`

- **OnSuccess**: <code>[DescribeExecutionResponse](src/models/describe-execution-response.ts)</code>
- **OnError**: throws <code>[Executions.DescribeExecutionError](src/resources/executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.executions.describeExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeExecutionResponse, Executions.DescribeExecutionError&gt;</code>, with `result.value` of type <code>[DescribeExecutionResponse](src/models/describe-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePipelineExecution(request: Executions.DescribePipelineExecutionRequest, options?: RequestOptions): ApiPromise&lt;DescribePipelineExecutionResponse, Executions.DescribePipelineExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about a specific pipeline execution, including the overall execution status and the status of each individual compute node. Use this operation to monitor execution progress and inspect per-node results, environment variables, and error details.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.executions.describePipelineExecution({
    workspaceName: "some example string",
    pipelineName: "some example string",
    pipelineExecutionId: "some example string",
  });
  // TODO: Handle 'response' of type DescribePipelineExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Executions.DescribePipelineExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.executions
  .describePipelineExecution({
    workspaceName: "some example string",
    pipelineName: "some example string",
    pipelineExecutionId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribePipelineExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline. |
| <code>pipelineExecutionId</code> | <code>string</code> | The unique identifier of the pipeline execution. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of compute nodes to return per request. This is an upper bound; the actual number of results may be less. Default: 50. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.executions.describePipelineExecution(request)`

- **OnSuccess**: <code>[DescribePipelineExecutionResponse](src/models/describe-pipeline-execution-response.ts)</code>
- **OnError**: throws <code>[Executions.DescribePipelineExecutionError](src/resources/executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.executions.describePipelineExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribePipelineExecutionResponse, Executions.DescribePipelineExecutionError&gt;</code>, with `result.value` of type <code>[DescribePipelineExecutionResponse](src/models/describe-pipeline-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listExecutions(request: Executions.ListExecutionsRequest, options?: RequestOptions): ApiPromise&lt;ListExecutionsResponse, Executions.ListExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of summaries of all executions.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.executions.listExecutions({
    targetResourceType: TargetResourceType.Asset,
    targetResourceId: "some example string",
  });
  // TODO: Handle 'response' of type ListExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Executions.ListExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.executions
  .listExecutions({ targetResourceType: TargetResourceType.Asset, targetResourceId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>targetResourceType</code> | <code>[TargetResourceType](src/models/target-resource-type.ts)</code> | The type of the target resource. |
| <code>targetResourceId</code> | <code>string</code> | The ID of the target resource. |
| <code>resolveToResourceType?</code> | <code>[ResolveToResourceType](src/models/resolve-to-resource-type.ts)</code> | The type of the resolved resource. |
| <code>resolveToResourceId?</code> | <code>string</code> | The ID of the resolved resource. |
| <code>nextToken?</code> | <code>string</code> | The token used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results returned for each paginated request. |
| <code>actionType?</code> | <code>string</code> | The type of action exectued. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.executions.listExecutions(request)`

- **OnSuccess**: <code>[ListExecutionsResponse](src/models/list-executions-response.ts)</code>
- **OnError**: throws <code>[Executions.ListExecutionsError](src/resources/executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.executions.listExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListExecutionsResponse, Executions.ListExecutionsError&gt;</code>, with `result.value` of type <code>[ListExecutionsResponse](src/models/list-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipelineExecutions(request: Executions.ListPipelineExecutionsRequest, options?: RequestOptions): ApiPromise&lt;ListPipelineExecutionsResponse, Executions.ListPipelineExecutionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists pipeline executions for a specific pipeline in a workspace. Supports filtering by state and time range. State can be combined with either startTime or endTime filters. Time range filters are grouped: use startTime filters (startTimeAfter, startTimeBefore) or endTime filters (endTimeAfter, endTimeBefore), but not both. Combining startTime and endTime filters returns an InvalidRequestException. Note: endTime filters only return executions in terminal states, as in-progress executions have no endTime.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.executions.listPipelineExecutions({
    workspaceName: "some example string",
    pipelineName: "some example string",
  });
  // TODO: Handle 'response' of type ListPipelineExecutionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Executions.ListPipelineExecutionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.executions
  .listPipelineExecutions({ workspaceName: "some example string", pipelineName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPipelineExecutionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return per request. This is an upper bound; the actual number of results may be less. Default: 50. |
| <code>state?</code> | <code>[StateListPipelineExecutions](src/models/state-list-pipeline-executions.ts)</code> | Filter by execution state. If not specified, executions in all states are returned. |
| <code>startTimeAfter?</code> | <code>Date</code> (date-time) | Inclusive lower bound on execution start time (ISO-8601). Only executions with startTime &gt;= startTimeAfter are returned. Cannot be combined with endTimeAfter or endTimeBefore. |
| <code>startTimeBefore?</code> | <code>Date</code> (date-time) | Exclusive upper bound on execution start time (ISO-8601). Only executions with startTime &lt; startTimeBefore are returned. Cannot be combined with endTimeAfter or endTimeBefore. |
| <code>endTimeAfter?</code> | <code>Date</code> (date-time) | Inclusive lower bound on execution end time (ISO-8601). Only executions with endTime &gt;= endTimeAfter are returned. Cannot be combined with startTimeAfter or startTimeBefore. Only matches executions in terminal states. |
| <code>endTimeBefore?</code> | <code>Date</code> (date-time) | Exclusive upper bound on execution end time (ISO-8601). Only executions with endTime &lt; endTimeBefore are returned. Cannot be combined with startTimeAfter or startTimeBefore. Only matches executions in terminal states. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.executions.listPipelineExecutions(request)`

- **OnSuccess**: <code>[ListPipelineExecutionsResponse](src/models/list-pipeline-executions-response.ts)</code>
- **OnError**: throws <code>[Executions.ListPipelineExecutionsError](src/resources/executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.executions.listPipelineExecutions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPipelineExecutionsResponse, Executions.ListPipelineExecutionsError&gt;</code>, with `result.value` of type <code>[ListPipelineExecutionsResponse](src/models/list-pipeline-executions-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startPipelineExecution(request: Executions.StartPipelineExecutionRequest, options?: RequestOptions): ApiPromise&lt;StartPipelineExecutionResponse, Executions.StartPipelineExecutionError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts execution of a pipeline in the specified workspace. Each compute node runs according to the DAG dependency order defined in the pipeline. Nodes without dependencies start immediately, while dependent nodes wait for all upstream nodes to complete successfully. You can provide runtime environment variable overrides that take the highest priority in the environment variable hierarchy, without modifying the pipeline definition.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.executions.startPipelineExecution({
    workspaceName: "some example string",
    pipelineName: "some example string",
  });
  // TODO: Handle 'response' of type StartPipelineExecutionResponse
} catch (err) {
  // TODO: Handle 'err' of type Executions.StartPipelineExecutionError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.executions
  .startPipelineExecution({ workspaceName: "some example string", pipelineName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartPipelineExecutionResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace containing the pipeline. |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline to execute. |
| <code>body?</code> | <code>[WorkspacesPipelinesExecutionsRequest](src/models/workspaces-pipelines-executions-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.executions.startPipelineExecution(request)`

- **OnSuccess**: <code>[StartPipelineExecutionResponse](src/models/start-pipeline-execution-response.ts)</code>
- **OnError**: throws <code>[Executions.StartPipelineExecutionError](src/resources/executions.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.executions.startPipelineExecution(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartPipelineExecutionResponse, Executions.StartPipelineExecutionError&gt;</code>, with `result.value` of type <code>[StartPipelineExecutionResponse](src/models/start-pipeline-execution-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Gateways

> Source: [Gateways](src/resources/gateways.ts)

<details>
<summary><code>createGateway(request?: Gateways.CreateGatewayRequest, options?: RequestOptions): ApiPromise&lt;CreateGatewayResponse, Gateways.CreateGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a gateway, which is a virtual or edge device that delivers industrial data streams from local servers to IoT SiteWise. For more information, see Ingesting data using a gateway in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.createGateway();
  // TODO: Handle 'response' of type CreateGatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type Gateways.CreateGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways.createGateway().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateGatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[Gateways20200301Request](src/models/gateways20200301-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.createGateway(request)`

- **OnSuccess**: <code>[CreateGatewayResponse](src/models/create-gateway-response.ts)</code>
- **OnError**: throws <code>[Gateways.CreateGatewayError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.createGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateGatewayResponse, Gateways.CreateGatewayError&gt;</code>, with `result.value` of type <code>[CreateGatewayResponse](src/models/create-gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteGateway(request: Gateways.DeleteGatewayRequest, options?: RequestOptions): ApiPromise&lt;string, Gateways.DeleteGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a gateway from IoT SiteWise. When you delete a gateway, some of the gateway's files remain in your gateway's file system.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.deleteGateway({ gatewayId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Gateways.DeleteGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways.deleteGateway({ gatewayId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gatewayId</code> | <code>string</code> | The ID of the gateway to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.deleteGateway(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Gateways.DeleteGatewayError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.deleteGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Gateways.DeleteGatewayError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGateway(request: Gateways.DescribeGatewayRequest, options?: RequestOptions): ApiPromise&lt;DescribeGatewayResponse, Gateways.DescribeGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a gateway.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.describeGateway({ gatewayId: "some example string" });
  // TODO: Handle 'response' of type DescribeGatewayResponse
} catch (err) {
  // TODO: Handle 'err' of type Gateways.DescribeGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways.describeGateway({ gatewayId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeGatewayResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gatewayId</code> | <code>string</code> | The ID of the gateway device. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.describeGateway(request)`

- **OnSuccess**: <code>[DescribeGatewayResponse](src/models/describe-gateway-response.ts)</code>
- **OnError**: throws <code>[Gateways.DescribeGatewayError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.describeGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeGatewayResponse, Gateways.DescribeGatewayError&gt;</code>, with `result.value` of type <code>[DescribeGatewayResponse](src/models/describe-gateway-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeGatewayCapabilityConfiguration(request: Gateways.DescribeGatewayCapabilityConfigurationRequest, options?: RequestOptions): ApiPromise&lt;DescribeGatewayCapabilityConfigurationResponse, Gateways.DescribeGatewayCapabilityConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Each gateway capability defines data sources for a gateway. This is the namespace of the gateway capability. . The namespace follows the format service:capability:version, where: service - The service providing the capability, or iotsitewise. capability - The specific capability type. Options include: opcuacollector for the OPC UA data source collector, or publisher for data publisher capability. version - The version number of the capability. Option include 2 for Classic streams, V2 gateways, and 3 for MQTT-enabled, V3 gateways. After updating a capability configuration, the sync status becomes OUT_OF_SYNC until the gateway processes the configuration.Use DescribeGatewayCapabilityConfiguration to check the sync status and verify the configuration was applied. A gateway can have multiple capability configurations with different namespaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.describeGatewayCapabilityConfiguration({
    gatewayId: "some example string",
    capabilityNamespace: "some example string",
  });
  // TODO: Handle 'response' of type DescribeGatewayCapabilityConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Gateways.DescribeGatewayCapabilityConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways
  .describeGatewayCapabilityConfiguration({
    gatewayId: "some example string",
    capabilityNamespace: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeGatewayCapabilityConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gatewayId</code> | <code>string</code> | The ID of the gateway that defines the capability configuration. |
| <code>capabilityNamespace</code> | <code>string</code> | The namespace of the capability configuration. For example, if you configure OPC UA sources for an MQTT-enabled gateway, your OPC-UA capability configuration has the namespace iotsitewise:opcuacollector:3. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.describeGatewayCapabilityConfiguration(request)`

- **OnSuccess**: <code>[DescribeGatewayCapabilityConfigurationResponse](src/models/describe-gateway-capability-configuration-response.ts)</code>
- **OnError**: throws <code>[Gateways.DescribeGatewayCapabilityConfigurationError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.describeGatewayCapabilityConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeGatewayCapabilityConfigurationResponse, Gateways.DescribeGatewayCapabilityConfigurationError&gt;</code>, with `result.value` of type <code>[DescribeGatewayCapabilityConfigurationResponse](src/models/describe-gateway-capability-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listGateways(request?: Gateways.ListGatewaysRequest, options?: RequestOptions): ApiPromise&lt;ListGatewaysResponse, Gateways.ListGatewaysError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of gateways.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.listGateways();
  // TODO: Handle 'response' of type ListGatewaysResponse
} catch (err) {
  // TODO: Handle 'err' of type Gateways.ListGatewaysError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways.listGateways().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListGatewaysResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.listGateways(request)`

- **OnSuccess**: <code>[ListGatewaysResponse](src/models/list-gateways-response.ts)</code>
- **OnError**: throws <code>[Gateways.ListGatewaysError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.listGateways(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListGatewaysResponse, Gateways.ListGatewaysError&gt;</code>, with `result.value` of type <code>[ListGatewaysResponse](src/models/list-gateways-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGateway(request: Gateways.UpdateGatewayRequest, options?: RequestOptions): ApiPromise&lt;string, Gateways.UpdateGatewayError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a gateway's name.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.updateGateway({ gatewayId: "some example string" });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Gateways.UpdateGatewayError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways.updateGateway({ gatewayId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gatewayId</code> | <code>string</code> | The ID of the gateway to update. |
| <code>body?</code> | <code>[Gateways20200301RequestUpdateGateway](src/models/gateways20200301-request-update-gateway.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.updateGateway(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Gateways.UpdateGatewayError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.updateGateway(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Gateways.UpdateGatewayError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateGatewayCapabilityConfiguration(request: Gateways.UpdateGatewayCapabilityConfigurationRequest, options?: RequestOptions): ApiPromise&lt;UpdateGatewayCapabilityConfigurationResponse, Gateways.UpdateGatewayCapabilityConfigurationError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a gateway capability configuration or defines a new capability configuration. Each gateway capability defines data sources for a gateway. Important workflow notes: Each gateway capability defines data sources for a gateway. This is the namespace of the gateway capability. . The namespace follows the format service:capability:version, where: service - The service providing the capability, or iotsitewise. capability - The specific capability type. Options include: opcuacollector for the OPC UA data source collector, or publisher for data publisher capability. version - The version number of the capability. Option include 2 for Classic streams, V2 gateways, and 3 for MQTT-enabled, V3 gateways. After updating a capability configuration, the sync status becomes OUT_OF_SYNC until the gateway processes the configuration.Use DescribeGatewayCapabilityConfiguration to check the sync status and verify the configuration was applied. A gateway can have multiple capability configurations with different namespaces.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.gateways.updateGatewayCapabilityConfiguration({
    gatewayId: "some example string",
  });
  // TODO: Handle 'response' of type UpdateGatewayCapabilityConfigurationResponse
} catch (err) {
  // TODO: Handle 'err' of type Gateways.UpdateGatewayCapabilityConfigurationError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.gateways
  .updateGatewayCapabilityConfiguration({ gatewayId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateGatewayCapabilityConfigurationResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>gatewayId</code> | <code>string</code> | The ID of the gateway to be updated. |
| <code>body?</code> | <code>[GatewaysCapability20200301Request](src/models/gateways-capability20200301-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.gateways.updateGatewayCapabilityConfiguration(request)`

- **OnSuccess**: <code>[UpdateGatewayCapabilityConfigurationResponse](src/models/update-gateway-capability-configuration-response.ts)</code>
- **OnError**: throws <code>[Gateways.UpdateGatewayCapabilityConfigurationError](src/resources/gateways.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.gateways.updateGatewayCapabilityConfiguration(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateGatewayCapabilityConfigurationResponse, Gateways.UpdateGatewayCapabilityConfigurationError&gt;</code>, with `result.value` of type <code>[UpdateGatewayCapabilityConfigurationResponse](src/models/update-gateway-capability-configuration-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Jobs

> Source: [Jobs](src/resources/jobs.ts)

<details>
<summary><code>createBulkImportJob(request?: Jobs.CreateBulkImportJobRequest, options?: RequestOptions): ApiPromise&lt;CreateBulkImportJobResponse, Jobs.CreateBulkImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Defines a job to ingest data to IoT SiteWise from Amazon S3. For more information, see Create a bulk import job (CLI) in the Amazon Simple Storage Service User Guide. Before you create a bulk import job that ingests data into time series outside of a workspace, you must enable IoT SiteWise warm tier or IoT SiteWise cold tier. For more information about how to configure storage settings, see PutStorageConfiguration. This requirement doesn't apply to bulk import jobs that ingest data into a session dataset in a workspace (jobs that specify a workspaceName and datasetId). Those jobs don't use IoT SiteWise warm or cold tier storage. Bulk import is designed to store historical data to IoT SiteWise. Newly ingested data in the hot tier triggers notifications and computations. After data moves from the hot tier to the warm or cold tier based on retention settings, it does not trigger computations or notifications. Data older than 7 days does not trigger computations or notifications.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.createBulkImportJob();
  // TODO: Handle 'response' of type CreateBulkImportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.CreateBulkImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.createBulkImportJob().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateBulkImportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[JobsRequest](src/models/jobs-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.createBulkImportJob(request)`

- **OnSuccess**: <code>[CreateBulkImportJobResponse](src/models/create-bulk-import-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.CreateBulkImportJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.createBulkImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateBulkImportJobResponse, Jobs.CreateBulkImportJobError&gt;</code>, with `result.value` of type <code>[CreateBulkImportJobResponse](src/models/create-bulk-import-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeBulkImportJob(request: Jobs.DescribeBulkImportJobRequest, options?: RequestOptions): ApiPromise&lt;DescribeBulkImportJobResponse, Jobs.DescribeBulkImportJobError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a bulk import job request. For more information, see Describe a bulk import job (CLI) in the Amazon Simple Storage Service User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.describeBulkImportJob({ jobId: "some example string" });
  // TODO: Handle 'response' of type DescribeBulkImportJobResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.DescribeBulkImportJobError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.describeBulkImportJob({ jobId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeBulkImportJobResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>jobId</code> | <code>string</code> | The ID of the job. |
| <code>workspaceName?</code> | <code>string</code> | The name of the workspace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.describeBulkImportJob(request)`

- **OnSuccess**: <code>[DescribeBulkImportJobResponse](src/models/describe-bulk-import-job-response.ts)</code>
- **OnError**: throws <code>[Jobs.DescribeBulkImportJobError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.describeBulkImportJob(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeBulkImportJobResponse, Jobs.DescribeBulkImportJobError&gt;</code>, with `result.value` of type <code>[DescribeBulkImportJobResponse](src/models/describe-bulk-import-job-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listBulkImportJobs(request?: Jobs.ListBulkImportJobsRequest, options?: RequestOptions): ApiPromise&lt;ListBulkImportJobsResponse, Jobs.ListBulkImportJobsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of bulk import job requests. For more information, see List bulk import jobs (CLI) in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.jobs.listBulkImportJobs();
  // TODO: Handle 'response' of type ListBulkImportJobsResponse
} catch (err) {
  // TODO: Handle 'err' of type Jobs.ListBulkImportJobsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.jobs.listBulkImportJobs().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListBulkImportJobsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. |
| <code>filter?</code> | <code>[FilterAwsIoTSiteWiseJobsApi](src/models/filter-aws-io-tsite-wise-jobs-api.ts)</code> | You can use a filter to select the bulk import jobs that you want to retrieve. |
| <code>workspaceName?</code> | <code>string</code> | The name of the workspace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.jobs.listBulkImportJobs(request)`

- **OnSuccess**: <code>[ListBulkImportJobsResponse](src/models/list-bulk-import-jobs-response.ts)</code>
- **OnError**: throws <code>[Jobs.ListBulkImportJobsError](src/resources/jobs.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.jobs.listBulkImportJobs(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListBulkImportJobsResponse, Jobs.ListBulkImportJobsError&gt;</code>, with `result.value` of type <code>[ListBulkImportJobsResponse](src/models/list-bulk-import-jobs-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Logging

> Source: [Logging](src/resources/logging.ts)

<details>
<summary><code>describeLoggingOptions(request?: Logging.DescribeLoggingOptionsRequest, options?: RequestOptions): ApiPromise&lt;DescribeLoggingOptionsResponse, Logging.DescribeLoggingOptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the current IoT SiteWise logging options.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logging.describeLoggingOptions();
  // TODO: Handle 'response' of type DescribeLoggingOptionsResponse
} catch (err) {
  // TODO: Handle 'err' of type Logging.DescribeLoggingOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logging.describeLoggingOptions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeLoggingOptionsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName?</code> | <code>string</code> | The name of the workspace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logging.describeLoggingOptions(request)`

- **OnSuccess**: <code>[DescribeLoggingOptionsResponse](src/models/describe-logging-options-response.ts)</code>
- **OnError**: throws <code>[Logging.DescribeLoggingOptionsError](src/resources/logging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logging.describeLoggingOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeLoggingOptionsResponse, Logging.DescribeLoggingOptionsError&gt;</code>, with `result.value` of type <code>[DescribeLoggingOptionsResponse](src/models/describe-logging-options-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>putLoggingOptions(request?: Logging.PutLoggingOptionsRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Logging.PutLoggingOptionsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sets logging options for IoT SiteWise.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.logging.putLoggingOptions();
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Logging.PutLoggingOptionsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.logging.putLoggingOptions().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[LoggingRequest](src/models/logging-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.logging.putLoggingOptions(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Logging.PutLoggingOptionsError](src/resources/logging.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.logging.putLoggingOptions(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Logging.PutLoggingOptionsError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Operations

> Source: [Operations](src/resources/operations.ts)

<details>
<summary><code>describeComputationModelExecutionSummary(request: Operations.DescribeComputationModelExecutionSummaryRequest, options?: RequestOptions): ApiPromise&lt;DescribeComputationModelExecutionSummaryResponse, Operations.DescribeComputationModelExecutionSummaryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about the execution summary of a computation model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.describeComputationModelExecutionSummary({
    computationModelId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeComputationModelExecutionSummaryResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.DescribeComputationModelExecutionSummaryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .describeComputationModelExecutionSummary({ computationModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeComputationModelExecutionSummaryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>computationModelId</code> | <code>string</code> | The ID of the computation model. |
| <code>resolveToResourceType?</code> | <code>[ResolveToResourceType](src/models/resolve-to-resource-type.ts)</code> | The type of the resolved resource. |
| <code>resolveToResourceId?</code> | <code>string</code> | The ID of the resolved resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.describeComputationModelExecutionSummary(request)`

- **OnSuccess**: <code>[DescribeComputationModelExecutionSummaryResponse](src/models/describe-computation-model-execution-summary-response.ts)</code>
- **OnError**: throws <code>[Operations.DescribeComputationModelExecutionSummaryError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.describeComputationModelExecutionSummary(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeComputationModelExecutionSummaryResponse, Operations.DescribeComputationModelExecutionSummaryError&gt;</code>, with `result.value` of type <code>[DescribeComputationModelExecutionSummaryResponse](src/models/describe-computation-model-execution-summary-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getCaptureData(request: Operations.GetCaptureDataRequest, options?: RequestOptions): ApiPromise&lt;GetCaptureDataResponse, Operations.GetCaptureDataError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves video data for a specific time range.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getCaptureData({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type GetCaptureDataResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetCaptureDataError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.getCaptureData({ workspaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetCaptureDataResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace that contains the capture source. |
| <code>body?</code> | <code>[WorkspacesGetCaptureDataRequest](src/models/workspaces-get-capture-data-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getCaptureData(request)`

- **OnSuccess**: <code>[GetCaptureDataResponse](src/models/get-capture-data-response.ts)</code>
- **OnError**: throws <code>[Operations.GetCaptureDataError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getCaptureData(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetCaptureDataResponse, Operations.GetCaptureDataError&gt;</code>, with `result.value` of type <code>[GetCaptureDataResponse](src/models/get-capture-data-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getQueryResults(request: Operations.GetQueryResultsRequest, options?: RequestOptions): ApiPromise&lt;GetQueryResultsResponse, Operations.GetQueryResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the paginated results of a query. Returns empty rows if the query is not yet complete.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getQueryResults({
    workspaceName: "some example string",
    queryId: "some example string",
  });
  // TODO: Handle 'response' of type GetQueryResultsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetQueryResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getQueryResults({ workspaceName: "some example string", queryId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetQueryResultsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace associated with the query. |
| <code>queryId</code> | <code>string</code> | The unique identifier for the query execution. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getQueryResults(request)`

- **OnSuccess**: <code>[GetQueryResultsResponse](src/models/get-query-results-response.ts)</code>
- **OnError**: throws <code>[Operations.GetQueryResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getQueryResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetQueryResultsResponse, Operations.GetQueryResultsError&gt;</code>, with `result.value` of type <code>[GetQueryResultsResponse](src/models/get-query-results-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getSearchResults(request: Operations.GetSearchResultsRequest, options?: RequestOptions): ApiPromise&lt;GetSearchResultsResponse, Operations.GetSearchResultsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the ranked results of a search, ordered by descending relevance score. Results are available only after the search has reached the SUCCEEDED status. Calling this on a search that exists but has not yet completed returns InvalidRequestException, while calling it on a search that does not exist returns ResourceNotFoundException. The response is paginated: when nextToken is present, pass it on a subsequent call to retrieve the next page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.getSearchResults({
    searchId: "some example string",
    workspaceName: "some example string",
  });
  // TODO: Handle 'response' of type GetSearchResultsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.GetSearchResultsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .getSearchResults({ searchId: "some example string", workspaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetSearchResultsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>searchId</code> | <code>string</code> | The identifier of the search whose results are retrieved. |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace the search belongs to. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return in a single page. Valid range is 1 to 10,000; if omitted, a service-defined default is used. |
| <code>nextToken?</code> | <code>string</code> | The pagination token returned by a previous GetSearchResults call. Provide it to retrieve the next page of results; omit it to retrieve the first page. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.getSearchResults(request)`

- **OnSuccess**: <code>[GetSearchResultsResponse](src/models/get-search-results-response.ts)</code>
- **OnError**: throws <code>[Operations.GetSearchResultsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.getSearchResults(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetSearchResultsResponse, Operations.GetSearchResultsError&gt;</code>, with `result.value` of type <code>[GetSearchResultsResponse](src/models/get-search-results-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>invokeAssistant(request?: Operations.InvokeAssistantRequest, options?: RequestOptions): ApiPromise&lt;InvokeAssistantResponse, Operations.InvokeAssistantError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Invokes SiteWise Assistant to start or continue a conversation.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.invokeAssistant();
  // TODO: Handle 'response' of type InvokeAssistantResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.InvokeAssistantError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations.invokeAssistant().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type InvokeAssistantResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[AssistantInvocationRequest](src/models/assistant-invocation-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.invokeAssistant(request)`

- **OnSuccess**: <code>[InvokeAssistantResponse](src/models/invoke-assistant-response.ts)</code>
- **OnError**: throws <code>[Operations.InvokeAssistantError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.invokeAssistant(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;InvokeAssistantResponse, Operations.InvokeAssistantError&gt;</code>, with `result.value` of type <code>[InvokeAssistantResponse](src/models/invoke-assistant-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetRelationships2(request: Operations.ListAssetRelationships2Request, options?: RequestOptions): ApiPromise&lt;ListAssetRelationshipsResponse, Operations.ListAssetRelationships2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of asset relationships for an asset. You can use this operation to identify an asset's root asset and all associated assets between that asset and its root.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listAssetRelationships2({
    assetId: "some example string",
    traversalType: TraversalType.PathToRoot,
  });
  // TODO: Handle 'response' of type ListAssetRelationshipsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListAssetRelationships2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listAssetRelationships2({ assetId: "some example string", traversalType: TraversalType.PathToRoot })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetRelationshipsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>traversalType</code> | <code>[TraversalType](src/models/traversal-type.ts)</code> | The type of traversal to use to identify asset relationships. Choose the following option: PATH_TO_ROOT – Identify the asset's parent assets up to the root asset. The asset that you specify in assetId is the first result in the list of assetRelationshipSummaries, and the root asset is the last result. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listAssetRelationships2(request)`

- **OnSuccess**: <code>[ListAssetRelationshipsResponse](src/models/list-asset-relationships-response.ts)</code>
- **OnError**: throws <code>[Operations.ListAssetRelationships2Error](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listAssetRelationships2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetRelationshipsResponse, Operations.ListAssetRelationships2Error&gt;</code>, with `result.value` of type <code>[ListAssetRelationshipsResponse](src/models/list-asset-relationships-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listCompositionRelationships(request: Operations.ListCompositionRelationshipsRequest, options?: RequestOptions): ApiPromise&lt;ListCompositionRelationshipsResponse, Operations.ListCompositionRelationshipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of composition relationships for an asset model of type COMPONENT_MODEL.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listCompositionRelationships({
    assetModelId: "some example string",
  });
  // TODO: Handle 'response' of type ListCompositionRelationshipsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListCompositionRelationshipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listCompositionRelationships({ assetModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListCompositionRelationshipsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listCompositionRelationships(request)`

- **OnSuccess**: <code>[ListCompositionRelationshipsResponse](src/models/list-composition-relationships-response.ts)</code>
- **OnError**: throws <code>[Operations.ListCompositionRelationshipsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listCompositionRelationships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListCompositionRelationshipsResponse, Operations.ListCompositionRelationshipsError&gt;</code>, with `result.value` of type <code>[ListCompositionRelationshipsResponse](src/models/list-composition-relationships-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listComputationModelResolveToResources(request: Operations.ListComputationModelResolveToResourcesRequest, options?: RequestOptions): ApiPromise&lt;ListComputationModelResolveToResourcesResponse, Operations.ListComputationModelResolveToResourcesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists all distinct resources that are resolved from the executed actions of the computation model.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listComputationModelResolveToResources({
    computationModelId: "some example string",
  });
  // TODO: Handle 'response' of type ListComputationModelResolveToResourcesResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListComputationModelResolveToResourcesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listComputationModelResolveToResources({ computationModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListComputationModelResolveToResourcesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>computationModelId</code> | <code>string</code> | The ID of the computation model for which to list resolved resources. |
| <code>nextToken?</code> | <code>string</code> | The token used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results returned for each paginated request. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listComputationModelResolveToResources(request)`

- **OnSuccess**: <code>[ListComputationModelResolveToResourcesResponse](src/models/list-computation-model-resolve-to-resources-response.ts)</code>
- **OnError**: throws <code>[Operations.ListComputationModelResolveToResourcesError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listComputationModelResolveToResources(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListComputationModelResolveToResourcesResponse, Operations.ListComputationModelResolveToResourcesError&gt;</code>, with `result.value` of type <code>[ListComputationModelResolveToResourcesResponse](src/models/list-computation-model-resolve-to-resources-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listDatasetDataSegmentRelationships(request: Operations.ListDatasetDataSegmentRelationshipsRequest, options?: RequestOptions): ApiPromise&lt;ListDatasetDataSegmentRelationshipsResponse, Operations.ListDatasetDataSegmentRelationshipsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of data segment relationships for a session dataset. Use this operation to find the curated datasets that reference data segments of the specified session dataset. Use the nextToken parameter to retrieve additional results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.operations.listDatasetDataSegmentRelationships({
    datasetId: "some example string",
    workspaceName: "some example string",
  });
  // TODO: Handle 'response' of type ListDatasetDataSegmentRelationshipsResponse
} catch (err) {
  // TODO: Handle 'err' of type Operations.ListDatasetDataSegmentRelationshipsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.operations
  .listDatasetDataSegmentRelationships({
    datasetId: "some example string",
    workspaceName: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListDatasetDataSegmentRelationshipsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>datasetId</code> | <code>string</code> | The ID of the session dataset to list data segment relationships for. |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace that contains the dataset. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.operations.listDatasetDataSegmentRelationships(request)`

- **OnSuccess**: <code>[ListDatasetDataSegmentRelationshipsResponse](src/models/list-dataset-data-segment-relationships-response.ts)</code>
- **OnError**: throws <code>[Operations.ListDatasetDataSegmentRelationshipsError](src/resources/operations.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.operations.listDatasetDataSegmentRelationships(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListDatasetDataSegmentRelationshipsResponse, Operations.ListDatasetDataSegmentRelationshipsError&gt;</code>, with `result.value` of type <code>[ListDatasetDataSegmentRelationshipsResponse](src/models/list-dataset-data-segment-relationships-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Pipelines

> Source: [Pipelines](src/resources/pipelines.ts)

<details>
<summary><code>createPipeline(request: Pipelines.CreatePipelineRequest, options?: RequestOptions): ApiPromise&lt;CreatePipelineResponse, Pipelines.CreatePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new pipeline in the specified workspace. A pipeline defines a directed acyclic graph (DAG) of compute nodes, where each node references a task and can declare dependencies on other nodes. Cyclic dependencies are not allowed. Nodes without dependencies run in parallel, while nodes with dependencies wait for all upstream nodes to complete successfully before starting. You can set environment variables at the pipeline level that are shared across all compute nodes, and override them at the individual compute node level.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipelines.createPipeline({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type CreatePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.CreatePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines.createPipeline({ workspaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>body?</code> | <code>[WorkspacesPipelinesRequest](src/models/workspaces-pipelines-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.createPipeline(request)`

- **OnSuccess**: <code>[CreatePipelineResponse](src/models/create-pipeline-response.ts)</code>
- **OnError**: throws <code>[Pipelines.CreatePipelineError](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.createPipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePipelineResponse, Pipelines.CreatePipelineError&gt;</code>, with `result.value` of type <code>[CreatePipelineResponse](src/models/create-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePipeline(request: Pipelines.DeletePipelineRequest, options?: RequestOptions): ApiPromise&lt;DeletePipelineResponse, Pipelines.DeletePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a pipeline from the specified workspace. A pipeline cannot be deleted if it has any active executions. Wait for all executions to complete before attempting to delete the pipeline, or use CancelPipelineExecution to stop a running execution.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipelines.deletePipeline({
    workspaceName: "some example string",
    pipelineName: "some example string",
  });
  // TODO: Handle 'response' of type DeletePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.DeletePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .deletePipeline({ workspaceName: "some example string", pipelineName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeletePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.deletePipeline(request)`

- **OnSuccess**: <code>[DeletePipelineResponse](src/models/delete-pipeline-response.ts)</code>
- **OnError**: throws <code>[Pipelines.DeletePipelineError](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.deletePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeletePipelineResponse, Pipelines.DeletePipelineError&gt;</code>, with `result.value` of type <code>[DeletePipelineResponse](src/models/delete-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePipeline(request: Pipelines.DescribePipelineRequest, options?: RequestOptions): ApiPromise&lt;DescribePipelineResponse, Pipelines.DescribePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about a specific pipeline in a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipelines.describePipeline({
    workspaceName: "some example string",
    pipelineName: "some example string",
  });
  // TODO: Handle 'response' of type DescribePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.DescribePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .describePipeline({ workspaceName: "some example string", pipelineName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline. |
| <code>version?</code> | <code>string</code> | The version number of the pipeline to retrieve. If not specified, returns the latest version. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.describePipeline(request)`

- **OnSuccess**: <code>[DescribePipelineResponse](src/models/describe-pipeline-response.ts)</code>
- **OnError**: throws <code>[Pipelines.DescribePipelineError](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.describePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribePipelineResponse, Pipelines.DescribePipelineError&gt;</code>, with `result.value` of type <code>[DescribePipelineResponse](src/models/describe-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPipelines(request: Pipelines.ListPipelinesRequest, options?: RequestOptions): ApiPromise&lt;ListPipelinesResponse, Pipelines.ListPipelinesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists pipelines in a workspace. To get complete details about a pipeline, use DescribePipeline.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipelines.listPipelines({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type ListPipelinesResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.ListPipelinesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines.listPipelines({ workspaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPipelinesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.listPipelines(request)`

- **OnSuccess**: <code>[ListPipelinesResponse](src/models/list-pipelines-response.ts)</code>
- **OnError**: throws <code>[Pipelines.ListPipelinesError](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.listPipelines(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPipelinesResponse, Pipelines.ListPipelinesError&gt;</code>, with `result.value` of type <code>[ListPipelinesResponse](src/models/list-pipelines-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePipeline(request: Pipelines.UpdatePipelineRequest, options?: RequestOptions): ApiPromise&lt;UpdatePipelineResponse, Pipelines.UpdatePipelineError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing pipeline in the specified workspace. Only the fields provided in the request are updated; fields not included in the request are preserved unchanged. You can update the pipeline description, environment variables, and the list of compute nodes independently.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.pipelines.updatePipeline({
    workspaceName: "some example string",
    pipelineName: "some example string",
  });
  // TODO: Handle 'response' of type UpdatePipelineResponse
} catch (err) {
  // TODO: Handle 'err' of type Pipelines.UpdatePipelineError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.pipelines
  .updatePipeline({ workspaceName: "some example string", pipelineName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePipelineResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>pipelineName</code> | <code>string</code> | The name of the pipeline to update. |
| <code>body?</code> | <code>[WorkspacesPipelinesRequestUpdatePipeline](src/models/workspaces-pipelines-request-update-pipeline.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.pipelines.updatePipeline(request)`

- **OnSuccess**: <code>[UpdatePipelineResponse](src/models/update-pipeline-response.ts)</code>
- **OnError**: throws <code>[Pipelines.UpdatePipelineError](src/resources/pipelines.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.pipelines.updatePipeline(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePipelineResponse, Pipelines.UpdatePipelineError&gt;</code>, with `result.value` of type <code>[UpdatePipelineResponse](src/models/update-pipeline-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Portals

> Source: [Portals](src/resources/portals.ts)

<details>
<summary><code>createPortal(request?: Portals.CreatePortalRequest, options?: RequestOptions): ApiPromise&lt;CreatePortalResponse, Portals.CreatePortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Creates a portal, which can contain projects and dashboards. IoT SiteWise Monitor uses IAM Identity Center or IAM to authenticate portal users and manage user permissions. Before you can sign in to a new portal, you must add at least one identity to that portal. For more information, see Adding or removing portal administrators in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portals.createPortal();
  // TODO: Handle 'response' of type CreatePortalResponse
} catch (err) {
  // TODO: Handle 'err' of type Portals.CreatePortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portals.createPortal().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreatePortalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PortalsRequest](src/models/portals-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portals.createPortal(request)`

- **OnSuccess**: <code>[CreatePortalResponse](src/models/create-portal-response.ts)</code>
- **OnError**: throws <code>[Portals.CreatePortalError](src/resources/portals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portals.createPortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreatePortalResponse, Portals.CreatePortalError&gt;</code>, with `result.value` of type <code>[CreatePortalResponse](src/models/create-portal-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deletePortal(request: Portals.DeletePortalRequest, options?: RequestOptions): ApiPromise&lt;DeletePortalResponse, Portals.DeletePortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a portal from IoT SiteWise Monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portals.deletePortal({ portalId: "some example string" });
  // TODO: Handle 'response' of type DeletePortalResponse
} catch (err) {
  // TODO: Handle 'err' of type Portals.DeletePortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portals.deletePortal({ portalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeletePortalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalId</code> | <code>string</code> | The ID of the portal to delete. |
| <code>clientToken?</code> | <code>string</code> | A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portals.deletePortal(request)`

- **OnSuccess**: <code>[DeletePortalResponse](src/models/delete-portal-response.ts)</code>
- **OnError**: throws <code>[Portals.DeletePortalError](src/resources/portals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portals.deletePortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeletePortalResponse, Portals.DeletePortalError&gt;</code>, with `result.value` of type <code>[DeletePortalResponse](src/models/delete-portal-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describePortal(request: Portals.DescribePortalRequest, options?: RequestOptions): ApiPromise&lt;DescribePortalResponse, Portals.DescribePortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a portal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portals.describePortal({ portalId: "some example string" });
  // TODO: Handle 'response' of type DescribePortalResponse
} catch (err) {
  // TODO: Handle 'err' of type Portals.DescribePortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portals.describePortal({ portalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribePortalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalId</code> | <code>string</code> | The ID of the portal. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portals.describePortal(request)`

- **OnSuccess**: <code>[DescribePortalResponse](src/models/describe-portal-response.ts)</code>
- **OnError**: throws <code>[Portals.DescribePortalError](src/resources/portals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portals.describePortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribePortalResponse, Portals.DescribePortalError&gt;</code>, with `result.value` of type <code>[DescribePortalResponse](src/models/describe-portal-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listPortals(request?: Portals.ListPortalsRequest, options?: RequestOptions): ApiPromise&lt;ListPortalsResponse, Portals.ListPortalsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of IoT SiteWise Monitor portals.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portals.listPortals();
  // TODO: Handle 'response' of type ListPortalsResponse
} catch (err) {
  // TODO: Handle 'err' of type Portals.ListPortalsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portals.listPortals().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListPortalsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portals.listPortals(request)`

- **OnSuccess**: <code>[ListPortalsResponse](src/models/list-portals-response.ts)</code>
- **OnError**: throws <code>[Portals.ListPortalsError](src/resources/portals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portals.listPortals(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListPortalsResponse, Portals.ListPortalsError&gt;</code>, with `result.value` of type <code>[ListPortalsResponse](src/models/list-portals-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updatePortal(request: Portals.UpdatePortalRequest, options?: RequestOptions): ApiPromise&lt;UpdatePortalResponse, Portals.UpdatePortalError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Updates an IoT SiteWise Monitor portal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.portals.updatePortal({ portalId: "some example string" });
  // TODO: Handle 'response' of type UpdatePortalResponse
} catch (err) {
  // TODO: Handle 'err' of type Portals.UpdatePortalError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.portals.updatePortal({ portalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdatePortalResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalId</code> | <code>string</code> | The ID of the portal to update. |
| <code>body?</code> | <code>[PortalsRequestUpdatePortal](src/models/portals-request-update-portal.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.portals.updatePortal(request)`

- **OnSuccess**: <code>[UpdatePortalResponse](src/models/update-portal-response.ts)</code>
- **OnError**: throws <code>[Portals.UpdatePortalError](src/resources/portals.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.portals.updatePortal(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdatePortalResponse, Portals.UpdatePortalError&gt;</code>, with `result.value` of type <code>[UpdatePortalResponse](src/models/update-portal-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Projects

> Source: [Projects](src/resources/projects.ts)

<details>
<summary><code>batchAssociateProjectAssets2(request: Projects.BatchAssociateProjectAssets2Request, options?: RequestOptions): ApiPromise&lt;BatchAssociateProjectAssetsResponse, Projects.BatchAssociateProjectAssets2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Associates a group (batch) of assets with an IoT SiteWise Monitor project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.batchAssociateProjectAssets2({ projectId: "some example string" });
  // TODO: Handle 'response' of type BatchAssociateProjectAssetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.BatchAssociateProjectAssets2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects
  .batchAssociateProjectAssets2({ projectId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchAssociateProjectAssetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>projectId</code> | <code>string</code> | The ID of the project to which to associate the assets. |
| <code>body?</code> | <code>[ProjectsAssetsAssociateRequest](src/models/projects-assets-associate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.batchAssociateProjectAssets2(request)`

- **OnSuccess**: <code>[BatchAssociateProjectAssetsResponse](src/models/batch-associate-project-assets-response.ts)</code>
- **OnError**: throws <code>[Projects.BatchAssociateProjectAssets2Error](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.batchAssociateProjectAssets2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchAssociateProjectAssetsResponse, Projects.BatchAssociateProjectAssets2Error&gt;</code>, with `result.value` of type <code>[BatchAssociateProjectAssetsResponse](src/models/batch-associate-project-assets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchDisassociateProjectAssets2(request: Projects.BatchDisassociateProjectAssets2Request, options?: RequestOptions): ApiPromise&lt;BatchDisassociateProjectAssetsResponse, Projects.BatchDisassociateProjectAssets2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a group (batch) of assets from an IoT SiteWise Monitor project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.batchDisassociateProjectAssets2({
    projectId: "some example string",
  });
  // TODO: Handle 'response' of type BatchDisassociateProjectAssetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.BatchDisassociateProjectAssets2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects
  .batchDisassociateProjectAssets2({ projectId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchDisassociateProjectAssetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>projectId</code> | <code>string</code> | The ID of the project from which to disassociate the assets. |
| <code>body?</code> | <code>[ProjectsAssetsDisassociateRequest](src/models/projects-assets-disassociate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.batchDisassociateProjectAssets2(request)`

- **OnSuccess**: <code>[BatchDisassociateProjectAssetsResponse](src/models/batch-disassociate-project-assets-response.ts)</code>
- **OnError**: throws <code>[Projects.BatchDisassociateProjectAssets2Error](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.batchDisassociateProjectAssets2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchDisassociateProjectAssetsResponse, Projects.BatchDisassociateProjectAssets2Error&gt;</code>, with `result.value` of type <code>[BatchDisassociateProjectAssetsResponse](src/models/batch-disassociate-project-assets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>createProject(request?: Projects.CreateProjectRequest, options?: RequestOptions): ApiPromise&lt;CreateProjectResponse, Projects.CreateProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Creates a project in the specified portal. Make sure that the project name and description don't contain confidential information.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.createProject();
  // TODO: Handle 'response' of type CreateProjectResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.CreateProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.createProject().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateProjectResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[ProjectsRequest](src/models/projects-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.createProject(request)`

- **OnSuccess**: <code>[CreateProjectResponse](src/models/create-project-response.ts)</code>
- **OnError**: throws <code>[Projects.CreateProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.createProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateProjectResponse, Projects.CreateProjectError&gt;</code>, with `result.value` of type <code>[CreateProjectResponse](src/models/create-project-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteProject(request: Projects.DeleteProjectRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Projects.DeleteProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a project from IoT SiteWise Monitor.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.deleteProject({ projectId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Projects.DeleteProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.deleteProject({ projectId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>projectId</code> | <code>string</code> | The ID of the project. |
| <code>clientToken?</code> | <code>string</code> | A unique case-sensitive identifier that you can provide to ensure the idempotency of the request. Don't reuse this client token if a new idempotent request is required. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.deleteProject(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Projects.DeleteProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.deleteProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Projects.DeleteProjectError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeProject(request: Projects.DescribeProjectRequest, options?: RequestOptions): ApiPromise&lt;DescribeProjectResponse, Projects.DescribeProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.describeProject({ projectId: "some example string" });
  // TODO: Handle 'response' of type DescribeProjectResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.DescribeProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.describeProject({ projectId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeProjectResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>projectId</code> | <code>string</code> | The ID of the project. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.describeProject(request)`

- **OnSuccess**: <code>[DescribeProjectResponse](src/models/describe-project-response.ts)</code>
- **OnError**: throws <code>[Projects.DescribeProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.describeProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeProjectResponse, Projects.DescribeProjectError&gt;</code>, with `result.value` of type <code>[DescribeProjectResponse](src/models/describe-project-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProjectAssets2(request: Projects.ListProjectAssets2Request, options?: RequestOptions): ApiPromise&lt;ListProjectAssetsResponse, Projects.ListProjectAssets2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of assets associated with an IoT SiteWise Monitor project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.listProjectAssets2({ projectId: "some example string" });
  // TODO: Handle 'response' of type ListProjectAssetsResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.ListProjectAssets2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.listProjectAssets2({ projectId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProjectAssetsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>projectId</code> | <code>string</code> | The ID of the project. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.listProjectAssets2(request)`

- **OnSuccess**: <code>[ListProjectAssetsResponse](src/models/list-project-assets-response.ts)</code>
- **OnError**: throws <code>[Projects.ListProjectAssets2Error](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.listProjectAssets2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProjectAssetsResponse, Projects.ListProjectAssets2Error&gt;</code>, with `result.value` of type <code>[ListProjectAssetsResponse](src/models/list-project-assets-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listProjects(request: Projects.ListProjectsRequest, options?: RequestOptions): ApiPromise&lt;ListProjectsResponse, Projects.ListProjectsError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of projects for an IoT SiteWise Monitor portal.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.listProjects({ portalId: "some example string" });
  // TODO: Handle 'response' of type ListProjectsResponse
} catch (err) {
  // TODO: Handle 'err' of type Projects.ListProjectsError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.listProjects({ portalId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListProjectsResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>portalId</code> | <code>string</code> | The ID of the portal. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50 |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.listProjects(request)`

- **OnSuccess**: <code>[ListProjectsResponse](src/models/list-projects-response.ts)</code>
- **OnError**: throws <code>[Projects.ListProjectsError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.listProjects(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListProjectsResponse, Projects.ListProjectsError&gt;</code>, with `result.value` of type <code>[ListProjectsResponse](src/models/list-projects-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateProject(request: Projects.UpdateProjectRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Projects.UpdateProjectError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

The IoT SiteWise Monitor feature will no longer be open to new customers starting November 7, 2025. If you would like to use the IoT SiteWise Monitor feature, sign up prior to that date. Existing customers can continue to use the service as normal. For more information, see IoT SiteWise Monitor availability change. Updates an IoT SiteWise Monitor project.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.projects.updateProject({ projectId: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Projects.UpdateProjectError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.projects.updateProject({ projectId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>projectId</code> | <code>string</code> | The ID of the project to update. |
| <code>body?</code> | <code>[ProjectsRequestUpdateProject](src/models/projects-request-update-project.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.projects.updateProject(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Projects.UpdateProjectError](src/resources/projects.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.projects.updateProject(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Projects.UpdateProjectError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Properties

> Source: [Properties](src/resources/properties.ts)

<details>
<summary><code>batchGetAssetPropertyAggregates(request?: Properties.BatchGetAssetPropertyAggregatesRequest, options?: RequestOptions): ApiPromise&lt;BatchGetAssetPropertyAggregatesResponse, Properties.BatchGetAssetPropertyAggregatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets aggregated values (for example, average, minimum, and maximum) for one or more asset properties. For more information, see Querying aggregates in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.batchGetAssetPropertyAggregates();
  // TODO: Handle 'response' of type BatchGetAssetPropertyAggregatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.BatchGetAssetPropertyAggregatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties.batchGetAssetPropertyAggregates().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetAssetPropertyAggregatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PropertiesBatchAggregatesRequest](src/models/properties-batch-aggregates-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.batchGetAssetPropertyAggregates(request)`

- **OnSuccess**: <code>[BatchGetAssetPropertyAggregatesResponse](src/models/batch-get-asset-property-aggregates-response.ts)</code>
- **OnError**: throws <code>[Properties.BatchGetAssetPropertyAggregatesError](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.batchGetAssetPropertyAggregates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetAssetPropertyAggregatesResponse, Properties.BatchGetAssetPropertyAggregatesError&gt;</code>, with `result.value` of type <code>[BatchGetAssetPropertyAggregatesResponse](src/models/batch-get-asset-property-aggregates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetAssetPropertyValue(request?: Properties.BatchGetAssetPropertyValueRequest, options?: RequestOptions): ApiPromise&lt;BatchGetAssetPropertyValueResponse, Properties.BatchGetAssetPropertyValueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the current value for one or more asset properties. For more information, see Querying current values in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.batchGetAssetPropertyValue();
  // TODO: Handle 'response' of type BatchGetAssetPropertyValueResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.BatchGetAssetPropertyValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties.batchGetAssetPropertyValue().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetAssetPropertyValueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PropertiesBatchLatestRequest](src/models/properties-batch-latest-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.batchGetAssetPropertyValue(request)`

- **OnSuccess**: <code>[BatchGetAssetPropertyValueResponse](src/models/batch-get-asset-property-value-response.ts)</code>
- **OnError**: throws <code>[Properties.BatchGetAssetPropertyValueError](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.batchGetAssetPropertyValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetAssetPropertyValueResponse, Properties.BatchGetAssetPropertyValueError&gt;</code>, with `result.value` of type <code>[BatchGetAssetPropertyValueResponse](src/models/batch-get-asset-property-value-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchGetAssetPropertyValueHistory(request?: Properties.BatchGetAssetPropertyValueHistoryRequest, options?: RequestOptions): ApiPromise&lt;BatchGetAssetPropertyValueHistoryResponse, Properties.BatchGetAssetPropertyValueHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the historical values for one or more asset properties. For more information, see Querying historical values in the IoT SiteWise User Guide.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.batchGetAssetPropertyValueHistory();
  // TODO: Handle 'response' of type BatchGetAssetPropertyValueHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.BatchGetAssetPropertyValueHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties.batchGetAssetPropertyValueHistory().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchGetAssetPropertyValueHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PropertiesBatchHistoryRequest](src/models/properties-batch-history-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.batchGetAssetPropertyValueHistory(request)`

- **OnSuccess**: <code>[BatchGetAssetPropertyValueHistoryResponse](src/models/batch-get-asset-property-value-history-response.ts)</code>
- **OnError**: throws <code>[Properties.BatchGetAssetPropertyValueHistoryError](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.batchGetAssetPropertyValueHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchGetAssetPropertyValueHistoryResponse, Properties.BatchGetAssetPropertyValueHistoryError&gt;</code>, with `result.value` of type <code>[BatchGetAssetPropertyValueHistoryResponse](src/models/batch-get-asset-property-value-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>batchPutAssetPropertyValue(request?: Properties.BatchPutAssetPropertyValueRequest, options?: RequestOptions): ApiPromise&lt;BatchPutAssetPropertyValueResponse, Properties.BatchPutAssetPropertyValueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Sends a list of asset property values to IoT SiteWise. Each value is a timestamp-quality-value (TQV) data point. For more information, see Ingesting data using the API in the IoT SiteWise User Guide. To identify an asset property, you must specify one of the following: The assetId and propertyId of an asset property. A propertyAlias, which is a data stream alias (for example, /company/windfarm/3/turbine/7/temperature). To define an asset property's alias, see UpdateAssetProperty. With respect to Unix epoch time, IoT SiteWise accepts only TQVs that have a timestamp of no more than 7 days in the past and no more than 10 minutes in the future. IoT SiteWise rejects timestamps outside of the inclusive range of [-7 days, +10 minutes] and returns a TimestampOutOfRangeException error. For each asset property, IoT SiteWise overwrites TQVs with duplicate timestamps unless the newer TQV has a different quality. For example, if you store a TQV {T1, GOOD, V1}, then storing {T1, GOOD, V2} replaces the existing TQV. IoT SiteWise authorizes access to each BatchPutAssetPropertyValue entry individually. For more information, see BatchPutAssetPropertyValue authorization in the IoT SiteWise User Guide

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.batchPutAssetPropertyValue();
  // TODO: Handle 'response' of type BatchPutAssetPropertyValueResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.BatchPutAssetPropertyValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties.batchPutAssetPropertyValue().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type BatchPutAssetPropertyValueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[PropertiesRequest](src/models/properties-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.batchPutAssetPropertyValue(request)`

- **OnSuccess**: <code>[BatchPutAssetPropertyValueResponse](src/models/batch-put-asset-property-value-response.ts)</code>
- **OnError**: throws <code>[Properties.BatchPutAssetPropertyValueError](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.batchPutAssetPropertyValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;BatchPutAssetPropertyValueResponse, Properties.BatchPutAssetPropertyValueError&gt;</code>, with `result.value` of type <code>[BatchPutAssetPropertyValueResponse](src/models/batch-put-asset-property-value-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeAssetProperty2(request: Properties.DescribeAssetProperty2Request, options?: RequestOptions): ApiPromise&lt;DescribeAssetPropertyResponse, Properties.DescribeAssetProperty2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about an asset property. When you call this operation for an attribute property, this response includes the default attribute value that you define in the asset model. If you update the default value in the model, this operation's response includes the new default value. This operation doesn't return the value of the asset property. To get the value of an asset property, use GetAssetPropertyValue.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.describeAssetProperty2({
    assetId: "some example string",
    propertyId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeAssetPropertyResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.DescribeAssetProperty2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties
  .describeAssetProperty2({ assetId: "some example string", propertyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeAssetPropertyResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>propertyId</code> | <code>string</code> | The ID of the asset property. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.describeAssetProperty2(request)`

- **OnSuccess**: <code>[DescribeAssetPropertyResponse](src/models/describe-asset-property-response.ts)</code>
- **OnError**: throws <code>[Properties.DescribeAssetProperty2Error](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.describeAssetProperty2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeAssetPropertyResponse, Properties.DescribeAssetProperty2Error&gt;</code>, with `result.value` of type <code>[DescribeAssetPropertyResponse](src/models/describe-asset-property-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAssetPropertyAggregates(request: Properties.GetAssetPropertyAggregatesRequest, options?: RequestOptions): ApiPromise&lt;GetAssetPropertyAggregatesResponse, Properties.GetAssetPropertyAggregatesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets aggregated values for an asset property. For more information, see Querying aggregates in the IoT SiteWise User Guide. To identify an asset property, you must specify one of the following: The assetId and propertyId of an asset property. A propertyAlias, which is a data stream alias (for example, /company/windfarm/3/turbine/7/temperature). To define an asset property's alias, see UpdateAssetProperty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.getAssetPropertyAggregates({
    aggregateTypes: [AggregateType.Average],
    resolution: "some example string",
    startDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  });
  // TODO: Handle 'response' of type GetAssetPropertyAggregatesResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.GetAssetPropertyAggregatesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties
  .getAssetPropertyAggregates({
    aggregateTypes: [AggregateType.Average],
    resolution: "some example string",
    startDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
    endDate: new Date(Date.UTC(2024, 0, 15, 9, 30, 0)),
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssetPropertyAggregatesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>aggregateTypes</code> | <code>[AggregateType](src/models/aggregate-type.ts)[]</code> | The data aggregating function. |
| <code>resolution</code> | <code>string</code> | The time interval over which to aggregate data. |
| <code>startDate</code> | <code>Date</code> (date-time) | The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time. |
| <code>endDate</code> | <code>Date</code> (date-time) | The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time. |
| <code>assetId?</code> | <code>string</code> | The ID of the asset, in UUID format. |
| <code>propertyId?</code> | <code>string</code> | The ID of the asset property, in UUID format. |
| <code>propertyAlias?</code> | <code>string</code> | The alias that identifies the property, such as an OPC-UA server data stream path (for example, /company/windfarm/3/turbine/7/temperature). For more information, see Mapping industrial data streams to asset properties in the IoT SiteWise User Guide. |
| <code>qualities?</code> | <code>[QualityVariantCccbdl](src/models/quality-variant-cccbdl.ts)[]</code> | The quality by which to filter asset data. |
| <code>timeOrdering?</code> | <code>[TimeOrderingVariantVepcou](src/models/time-ordering-variant-vepcou.ts)</code> | The chronological sorting order of the requested information. Default: ASCENDING |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first. The size of the result set is equal to 1 MB. The number of data points in the result set is equal to the value of maxResults. The maximum value of maxResults is 2500. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.getAssetPropertyAggregates(request)`

- **OnSuccess**: <code>[GetAssetPropertyAggregatesResponse](src/models/get-asset-property-aggregates-response.ts)</code>
- **OnError**: throws <code>[Properties.GetAssetPropertyAggregatesError](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.getAssetPropertyAggregates(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssetPropertyAggregatesResponse, Properties.GetAssetPropertyAggregatesError&gt;</code>, with `result.value` of type <code>[GetAssetPropertyAggregatesResponse](src/models/get-asset-property-aggregates-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAssetPropertyValue(request?: Properties.GetAssetPropertyValueRequest, options?: RequestOptions): ApiPromise&lt;GetAssetPropertyValueResponse, Properties.GetAssetPropertyValueError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets an asset property's current value. For more information, see Querying current values in the IoT SiteWise User Guide. To identify an asset property, you must specify one of the following: The assetId and propertyId of an asset property. A propertyAlias, which is a data stream alias (for example, /company/windfarm/3/turbine/7/temperature). To define an asset property's alias, see UpdateAssetProperty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.getAssetPropertyValue();
  // TODO: Handle 'response' of type GetAssetPropertyValueResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.GetAssetPropertyValueError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties.getAssetPropertyValue().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssetPropertyValueResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId?</code> | <code>string</code> | The ID of the asset, in UUID format. |
| <code>propertyId?</code> | <code>string</code> | The ID of the asset property, in UUID format. |
| <code>propertyAlias?</code> | <code>string</code> | The alias that identifies the property, such as an OPC-UA server data stream path (for example, /company/windfarm/3/turbine/7/temperature). For more information, see Mapping industrial data streams to asset properties in the IoT SiteWise User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.getAssetPropertyValue(request)`

- **OnSuccess**: <code>[GetAssetPropertyValueResponse](src/models/get-asset-property-value-response.ts)</code>
- **OnError**: throws <code>[Properties.GetAssetPropertyValueError](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.getAssetPropertyValue(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssetPropertyValueResponse, Properties.GetAssetPropertyValueError&gt;</code>, with `result.value` of type <code>[GetAssetPropertyValueResponse](src/models/get-asset-property-value-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getAssetPropertyValueHistory(request?: Properties.GetAssetPropertyValueHistoryRequest, options?: RequestOptions): ApiPromise&lt;GetAssetPropertyValueHistoryResponse, Properties.GetAssetPropertyValueHistoryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Gets the history of an asset property's values. For more information, see Querying historical values in the IoT SiteWise User Guide. To identify an asset property, you must specify one of the following: The assetId and propertyId of an asset property. A propertyAlias, which is a data stream alias (for example, /company/windfarm/3/turbine/7/temperature). To define an asset property's alias, see UpdateAssetProperty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.getAssetPropertyValueHistory();
  // TODO: Handle 'response' of type GetAssetPropertyValueHistoryResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.GetAssetPropertyValueHistoryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties.getAssetPropertyValueHistory().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetAssetPropertyValueHistoryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId?</code> | <code>string</code> | The ID of the asset, in UUID format. |
| <code>propertyId?</code> | <code>string</code> | The ID of the asset property, in UUID format. |
| <code>propertyAlias?</code> | <code>string</code> | The alias that identifies the property, such as an OPC-UA server data stream path (for example, /company/windfarm/3/turbine/7/temperature). For more information, see Mapping industrial data streams to asset properties in the IoT SiteWise User Guide. |
| <code>startDate?</code> | <code>Date</code> (date-time) | The exclusive start of the range from which to query historical data, expressed in seconds in Unix epoch time. |
| <code>endDate?</code> | <code>Date</code> (date-time) | The inclusive end of the range from which to query historical data, expressed in seconds in Unix epoch time. |
| <code>qualities?</code> | <code>[QualityVariantCccbdl](src/models/quality-variant-cccbdl.ts)[]</code> | The quality by which to filter asset data. |
| <code>timeOrdering?</code> | <code>[TimeOrderingVariantVepcou](src/models/time-ordering-variant-vepcou.ts)</code> | The chronological sorting order of the requested information. Default: ASCENDING |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. A result set is returned in the two cases, whichever occurs first. The size of the result set is equal to 4 MB. The number of data points in the result set is equal to the value of maxResults. The maximum value of maxResults is 20000. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.getAssetPropertyValueHistory(request)`

- **OnSuccess**: <code>[GetAssetPropertyValueHistoryResponse](src/models/get-asset-property-value-history-response.ts)</code>
- **OnError**: throws <code>[Properties.GetAssetPropertyValueHistoryError](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.getAssetPropertyValueHistory(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetAssetPropertyValueHistoryResponse, Properties.GetAssetPropertyValueHistoryError&gt;</code>, with `result.value` of type <code>[GetAssetPropertyValueHistoryResponse](src/models/get-asset-property-value-history-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>getInterpolatedAssetPropertyValues(request: Properties.GetInterpolatedAssetPropertyValuesRequest, options?: RequestOptions): ApiPromise&lt;GetInterpolatedAssetPropertyValuesResponse, Properties.GetInterpolatedAssetPropertyValuesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Get interpolated values for an asset property for a specified time interval, during a period of time. If your time series is missing data points during the specified time interval, you can use interpolation to estimate the missing data. For example, you can use this operation to return the interpolated temperature values for a wind turbine every 24 hours over a duration of 7 days. To identify an asset property, you must specify one of the following: The assetId and propertyId of an asset property. A propertyAlias, which is a data stream alias (for example, /company/windfarm/3/turbine/7/temperature). To define an asset property's alias, see UpdateAssetProperty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.getInterpolatedAssetPropertyValues({
    startTimeInSeconds: 1,
    endTimeInSeconds: 1,
    quality: QualityVariantCccbdl.Good,
    intervalInSeconds: 1,
    type: "some example string",
  });
  // TODO: Handle 'response' of type GetInterpolatedAssetPropertyValuesResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.GetInterpolatedAssetPropertyValuesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties
  .getInterpolatedAssetPropertyValues({
    startTimeInSeconds: 1,
    endTimeInSeconds: 1,
    quality: QualityVariantCccbdl.Good,
    intervalInSeconds: 1,
    type: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type GetInterpolatedAssetPropertyValuesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>startTimeInSeconds</code> | <code>number</code> | The exclusive start of the range from which to interpolate data, expressed in seconds in Unix epoch time. |
| <code>endTimeInSeconds</code> | <code>number</code> | The inclusive end of the range from which to interpolate data, expressed in seconds in Unix epoch time. |
| <code>quality</code> | <code>[QualityVariantCccbdl](src/models/quality-variant-cccbdl.ts)</code> | The quality of the asset property value. You can use this parameter as a filter to choose only the asset property values that have a specific quality. |
| <code>intervalInSeconds</code> | <code>number</code> | The time interval in seconds over which to interpolate data. Each interval starts when the previous one ends. |
| <code>type</code> | <code>string</code> | The interpolation type. Valid values: LINEAR_INTERPOLATION \| LOCF_INTERPOLATION LINEAR_INTERPOLATION – Estimates missing data using linear interpolation. For example, you can use this operation to return the interpolated temperature values for a wind turbine every 24 hours over a duration of 7 days. If the interpolation starts July 1, 2021, at 9 AM, IoT SiteWise returns the first interpolated value on July 2, 2021, at 9 AM, the second interpolated value on July 3, 2021, at 9 AM, and so on. LOCF_INTERPOLATION – Estimates missing data using last observation carried forward interpolation If no da |
| <code>assetId?</code> | <code>string</code> | The ID of the asset, in UUID format. |
| <code>propertyId?</code> | <code>string</code> | The ID of the asset property, in UUID format. |
| <code>propertyAlias?</code> | <code>string</code> | The alias that identifies the property, such as an OPC-UA server data stream path (for example, /company/windfarm/3/turbine/7/temperature). For more information, see Mapping industrial data streams to asset properties in the IoT SiteWise User Guide. |
| <code>startTimeOffsetInNanos?</code> | <code>number</code> | The nanosecond offset converted from startTimeInSeconds. |
| <code>endTimeOffsetInNanos?</code> | <code>number</code> | The nanosecond offset converted from endTimeInSeconds. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. If not specified, the default value is 10. |
| <code>intervalWindowInSeconds?</code> | <code>number</code> | The query interval for the window, in seconds. IoT SiteWise computes each interpolated value by using data points from the timestamp of each interval, minus the window to the timestamp of each interval plus the window. If not specified, the window ranges between the start time minus the interval and the end time plus the interval. If you specify a value for the intervalWindowInSeconds parameter, the value for the type parameter must be LINEAR_INTERPOLATION. If a data point isn't found during the specified query window, IoT SiteWise won't return an interpolated value for the interval. This indi |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.getInterpolatedAssetPropertyValues(request)`

- **OnSuccess**: <code>[GetInterpolatedAssetPropertyValuesResponse](src/models/get-interpolated-asset-property-values-response.ts)</code>
- **OnError**: throws <code>[Properties.GetInterpolatedAssetPropertyValuesError](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.getInterpolatedAssetPropertyValues(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;GetInterpolatedAssetPropertyValuesResponse, Properties.GetInterpolatedAssetPropertyValuesError&gt;</code>, with `result.value` of type <code>[GetInterpolatedAssetPropertyValuesResponse](src/models/get-interpolated-asset-property-values-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetModelProperties2(request: Properties.ListAssetModelProperties2Request, options?: RequestOptions): ApiPromise&lt;ListAssetModelPropertiesResponse, Properties.ListAssetModelProperties2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of properties associated with an asset model. If you update properties associated with the model before you finish listing all the properties, you need to start all over again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.listAssetModelProperties2({ assetModelId: "some example string" });
  // TODO: Handle 'response' of type ListAssetModelPropertiesResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.ListAssetModelProperties2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties
  .listAssetModelProperties2({ assetModelId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetModelPropertiesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetModelId</code> | <code>string</code> | The ID of the asset model. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. If not specified, the default value is 50. |
| <code>filter?</code> | <code>[Filter](src/models/filter.ts)</code> | Filters the requested list of asset model properties. You can choose one of the following options: ALL – The list includes all asset model properties for a given asset model ID. BASE – The list includes only base asset model properties for a given asset model ID. Default: BASE |
| <code>assetModelVersion?</code> | <code>string</code> | The version alias that specifies the latest or active version of the asset model. The details are returned in the response. The default value is LATEST. See Asset model versions in the IoT SiteWise User Guide. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.listAssetModelProperties2(request)`

- **OnSuccess**: <code>[ListAssetModelPropertiesResponse](src/models/list-asset-model-properties-response.ts)</code>
- **OnError**: throws <code>[Properties.ListAssetModelProperties2Error](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.listAssetModelProperties2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetModelPropertiesResponse, Properties.ListAssetModelProperties2Error&gt;</code>, with `result.value` of type <code>[ListAssetModelPropertiesResponse](src/models/list-asset-model-properties-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listAssetProperties2(request: Properties.ListAssetProperties2Request, options?: RequestOptions): ApiPromise&lt;ListAssetPropertiesResponse, Properties.ListAssetProperties2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of properties associated with an asset. If you update properties associated with the model before you finish listing all the properties, you need to start all over again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.listAssetProperties2({ assetId: "some example string" });
  // TODO: Handle 'response' of type ListAssetPropertiesResponse
} catch (err) {
  // TODO: Handle 'err' of type Properties.ListAssetProperties2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties.listAssetProperties2({ assetId: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListAssetPropertiesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. If not specified, the default value is 50. |
| <code>filter?</code> | <code>[Filter](src/models/filter.ts)</code> | Filters the requested list of asset properties. You can choose one of the following options: ALL – The list includes all asset properties for a given asset model ID. BASE – The list includes only base asset properties for a given asset model ID. Default: BASE |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.listAssetProperties2(request)`

- **OnSuccess**: <code>[ListAssetPropertiesResponse](src/models/list-asset-properties-response.ts)</code>
- **OnError**: throws <code>[Properties.ListAssetProperties2Error](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.listAssetProperties2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListAssetPropertiesResponse, Properties.ListAssetProperties2Error&gt;</code>, with `result.value` of type <code>[ListAssetPropertiesResponse](src/models/list-asset-properties-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateAssetProperty2(request: Properties.UpdateAssetProperty2Request, options?: RequestOptions): ApiPromise&lt;string, Properties.UpdateAssetProperty2Error&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an asset property's alias and notification state. This operation overwrites the property's existing alias and notification state. To keep your existing property's alias or notification state, you must include the existing values in the UpdateAssetProperty request. For more information, see DescribeAssetProperty.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.properties.updateAssetProperty2({
    assetId: "some example string",
    propertyId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type Properties.UpdateAssetProperty2Error, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.properties
  .updateAssetProperty2({ assetId: "some example string", propertyId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>assetId</code> | <code>string</code> | The ID of the asset to be updated. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>propertyId</code> | <code>string</code> | The ID of the asset property to be updated. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>body?</code> | <code>[AssetsPropertiesRequest](src/models/assets-properties-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.properties.updateAssetProperty2(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[Properties.UpdateAssetProperty2Error](src/resources/properties.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.properties.updateAssetProperty2(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, Properties.UpdateAssetProperty2Error&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Queries

> Source: [Queries](src/resources/queries.ts)

<details>
<summary><code>describeQuery(request: Queries.DescribeQueryRequest, options?: RequestOptions): ApiPromise&lt;DescribeQueryResponse, Queries.DescribeQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a query, including its status.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queries.describeQuery({
    workspaceName: "some example string",
    queryId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeQueryResponse
} catch (err) {
  // TODO: Handle 'err' of type Queries.DescribeQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries
  .describeQuery({ workspaceName: "some example string", queryId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeQueryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace associated with the query. |
| <code>queryId</code> | <code>string</code> | The unique identifier for the query execution. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.describeQuery(request)`

- **OnSuccess**: <code>[DescribeQueryResponse](src/models/describe-query-response.ts)</code>
- **OnError**: throws <code>[Queries.DescribeQueryError](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.describeQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeQueryResponse, Queries.DescribeQueryError&gt;</code>, with `result.value` of type <code>[DescribeQueryResponse](src/models/describe-query-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>executeQuery(request?: Queries.ExecuteQueryRequest, options?: RequestOptions): ApiPromise&lt;ExecuteQueryResponse, Queries.ExecuteQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Run SQL queries to retrieve metadata and time-series data from asset models, assets, measurements, metrics, transforms, and aggregates.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queries.executeQuery();
  // TODO: Handle 'response' of type ExecuteQueryResponse
} catch (err) {
  // TODO: Handle 'err' of type Queries.ExecuteQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries.executeQuery().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ExecuteQueryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[QueriesExecutionRequest](src/models/queries-execution-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.executeQuery(request)`

- **OnSuccess**: <code>[ExecuteQueryResponse](src/models/execute-query-response.ts)</code>
- **OnError**: throws <code>[Queries.ExecuteQueryError](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.executeQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ExecuteQueryResponse, Queries.ExecuteQueryError&gt;</code>, with `result.value` of type <code>[ExecuteQueryResponse](src/models/execute-query-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listQueries(request: Queries.ListQueriesRequest, options?: RequestOptions): ApiPromise&lt;ListQueriesResponse, Queries.ListQueriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of queries for a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queries.listQueries({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type ListQueriesResponse
} catch (err) {
  // TODO: Handle 'err' of type Queries.ListQueriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries.listQueries({ workspaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListQueriesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace to list queries for. |
| <code>filter?</code> | <code>string</code> | An optional filter to return only queries with the specified status. The value must be one of the supported query statuses: SUBMITTED, RUNNING, COMPLETED, FAILED, CANCELED, or CANCELING. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.listQueries(request)`

- **OnSuccess**: <code>[ListQueriesResponse](src/models/list-queries-response.ts)</code>
- **OnError**: throws <code>[Queries.ListQueriesError](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.listQueries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListQueriesResponse, Queries.ListQueriesError&gt;</code>, with `result.value` of type <code>[ListQueriesResponse](src/models/list-queries-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startQuery(request: Queries.StartQueryRequest, options?: RequestOptions): ApiPromise&lt;StartQueryResponse, Queries.StartQueryError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an asynchronous SQL query against workspace telemetry, annotations, data segment, and dataset data.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.queries.startQuery({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type StartQueryResponse
} catch (err) {
  // TODO: Handle 'err' of type Queries.StartQueryError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.queries.startQuery({ workspaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartQueryResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace to query. |
| <code>body?</code> | <code>[WorkspacesQueriesRequest](src/models/workspaces-queries-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.queries.startQuery(request)`

- **OnSuccess**: <code>[StartQueryResponse](src/models/start-query-response.ts)</code>
- **OnError**: throws <code>[Queries.StartQueryError](src/resources/queries.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.queries.startQuery(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartQueryResponse, Queries.StartQueryError&gt;</code>, with `result.value` of type <code>[StartQueryResponse](src/models/start-query-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Searches

> Source: [Searches](src/resources/searches.ts)

<details>
<summary><code>describeSearch(request: Searches.DescribeSearchRequest, options?: RequestOptions): ApiPromise&lt;DescribeSearchResponse, Searches.DescribeSearchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Returns the current status and metadata of a single search, including the query that was submitted, the search type, and — when the search has failed — the reason. Use this to poll a search started with StartSearch until it reaches a terminal status (SUCCEEDED or FAILED).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.searches.describeSearch({
    workspaceName: "some example string",
    searchId: "some example string",
  });
  // TODO: Handle 'response' of type DescribeSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Searches.DescribeSearchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.searches
  .describeSearch({ workspaceName: "some example string", searchId: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace the search belongs to. |
| <code>searchId</code> | <code>string</code> | The identifier of the search to describe. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.searches.describeSearch(request)`

- **OnSuccess**: <code>[DescribeSearchResponse](src/models/describe-search-response.ts)</code>
- **OnError**: throws <code>[Searches.DescribeSearchError](src/resources/searches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.searches.describeSearch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeSearchResponse, Searches.DescribeSearchError&gt;</code>, with `result.value` of type <code>[DescribeSearchResponse](src/models/describe-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listSearches(request: Searches.ListSearchesRequest, options?: RequestOptions): ApiPromise&lt;ListSearchesResponse, Searches.ListSearchesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists the searches in a workspace, most recently started first. Results can be narrowed with optional filters (status, search type, group, and started-at time range) and are paginated: when nextToken is present, pass it on a subsequent call to retrieve the next page.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.searches.listSearches({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type ListSearchesResponse
} catch (err) {
  // TODO: Handle 'err' of type Searches.ListSearchesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.searches.listSearches({ workspaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListSearchesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace whose searches are listed. |
| <code>body?</code> | <code>[WorkspacesSearchesListRequest](src/models/workspaces-searches-list-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.searches.listSearches(request)`

- **OnSuccess**: <code>[ListSearchesResponse](src/models/list-searches-response.ts)</code>
- **OnError**: throws <code>[Searches.ListSearchesError](src/resources/searches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.searches.listSearches(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListSearchesResponse, Searches.ListSearchesError&gt;</code>, with `result.value` of type <code>[ListSearchesResponse](src/models/list-searches-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>startSearch(request: Searches.StartSearchRequest, options?: RequestOptions): ApiPromise&lt;StartSearchResponse, Searches.StartSearchError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Starts an asynchronous search over the data in a workspace. The search runs in the background; the response returns immediately with a searchId and an initial status of QUEUED. Use DescribeSearch to poll for completion and GetSearchResults to retrieve the results once the search reaches SUCCEEDED. The request is idempotent on clientToken: repeating a call with the same token returns the original search instead of starting a new one.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.searches.startSearch({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type StartSearchResponse
} catch (err) {
  // TODO: Handle 'err' of type Searches.StartSearchError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.searches.startSearch({ workspaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type StartSearchResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace whose data is searched. |
| <code>body?</code> | <code>[WorkspacesSearchesRequest](src/models/workspaces-searches-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.searches.startSearch(request)`

- **OnSuccess**: <code>[StartSearchResponse](src/models/start-search-response.ts)</code>
- **OnError**: throws <code>[Searches.StartSearchError](src/resources/searches.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.searches.startSearch(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;StartSearchResponse, Searches.StartSearchError&gt;</code>, with `result.value` of type <code>[StartSearchResponse](src/models/start-search-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tags

> Source: [Tags](src/resources/tags.ts)

<details>
<summary><code>listTagsForResource(request: Tags.ListTagsForResourceRequest, options?: RequestOptions): ApiPromise&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves the list of tags for an IoT SiteWise resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.listTagsForResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type ListTagsForResourceResponse
} catch (err) {
  // TODO: Handle 'err' of type Tags.ListTagsForResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.listTagsForResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTagsForResourceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.listTagsForResource(request)`

- **OnSuccess**: <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: throws <code>[Tags.ListTagsForResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.listTagsForResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTagsForResourceResponse, Tags.ListTagsForResourceError&gt;</code>, with `result.value` of type <code>[ListTagsForResourceResponse](src/models/list-tags-for-resource-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>tagResource(request: Tags.TagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Adds tags to an IoT SiteWise resource. If a tag already exists for the resource, this operation updates the tag's value.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.tagResource({ resourceArn: "some example string" });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.TagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags.tagResource({ resourceArn: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to tag. |
| <code>body?</code> | <code>[TagsRequest](src/models/tags-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.tagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.TagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.tagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.TagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>untagResource(request: Tags.UntagResourceRequest, options?: RequestOptions): ApiPromise&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Removes a tag from an IoT SiteWise resource.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tags.untagResource({
    resourceArn: "some example string",
    tagKeys: ["some example string"],
  });
  // TODO: Handle 'response' of type Record<string, unknown>
} catch (err) {
  // TODO: Handle 'err' of type Tags.UntagResourceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tags
  .untagResource({ resourceArn: "some example string", tagKeys: ["some example string"] })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type Record<string, unknown>
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>resourceArn</code> | <code>string</code> | The ARN of the resource to untag. |
| <code>tagKeys</code> | <code>string[]</code> | A list of keys for tags to remove from the resource. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tags.untagResource(request)`

- **OnSuccess**: <code>Record&lt;string, unknown&gt;</code>
- **OnError**: throws <code>[Tags.UntagResourceError](src/resources/tags.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tags.untagResource(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;Record&lt;string, unknown&gt;, Tags.UntagResourceError&gt;</code>, with `result.value` of type <code>Record&lt;string, unknown&gt;</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Tasks

> Source: [Tasks](src/resources/tasks.ts)

<details>
<summary><code>createTask(request: Tasks.CreateTaskRequest, options?: RequestOptions): ApiPromise&lt;CreateTaskResponse, Tasks.CreateTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a new task in the specified workspace. A task defines a reusable containerized compute workload that can be referenced by one or more pipeline compute nodes. Specify a containerTaskConfiguration for custom container workloads with configurable ECR image, processing type, processing unit, and environment variables.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.createTask({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type CreateTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Tasks.CreateTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.createTask({ workspaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>body?</code> | <code>[WorkspacesTasksRequest](src/models/workspaces-tasks-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.createTask(request)`

- **OnSuccess**: <code>[CreateTaskResponse](src/models/create-task-response.ts)</code>
- **OnError**: throws <code>[Tasks.CreateTaskError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.createTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateTaskResponse, Tasks.CreateTaskError&gt;</code>, with `result.value` of type <code>[CreateTaskResponse](src/models/create-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTask(request: Tasks.DeleteTaskRequest, options?: RequestOptions): ApiPromise&lt;DeleteTaskResponse, Tasks.DeleteTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a task from the specified workspace. A task cannot be deleted if it is currently referenced by any existing pipeline. Remove the task from all pipelines before attempting to delete it.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.deleteTask({
    workspaceName: "some example string",
    taskName: "some example string",
  });
  // TODO: Handle 'response' of type DeleteTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Tasks.DeleteTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .deleteTask({ workspaceName: "some example string", taskName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>taskName</code> | <code>string</code> | The name of the task to delete. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.deleteTask(request)`

- **OnSuccess**: <code>[DeleteTaskResponse](src/models/delete-task-response.ts)</code>
- **OnError**: throws <code>[Tasks.DeleteTaskError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.deleteTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteTaskResponse, Tasks.DeleteTaskError&gt;</code>, with `result.value` of type <code>[DeleteTaskResponse](src/models/delete-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTask(request: Tasks.DescribeTaskRequest, options?: RequestOptions): ApiPromise&lt;DescribeTaskResponse, Tasks.DescribeTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves detailed information about a specific task in a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.describeTask({
    workspaceName: "some example string",
    taskName: "some example string",
  });
  // TODO: Handle 'response' of type DescribeTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Tasks.DescribeTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .describeTask({ workspaceName: "some example string", taskName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>taskName</code> | <code>string</code> | The name of the task. |
| <code>version?</code> | <code>string</code> | The version number of the task to retrieve. If not specified, returns the latest version. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.describeTask(request)`

- **OnSuccess**: <code>[DescribeTaskResponse](src/models/describe-task-response.ts)</code>
- **OnError**: throws <code>[Tasks.DescribeTaskError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.describeTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeTaskResponse, Tasks.DescribeTaskError&gt;</code>, with `result.value` of type <code>[DescribeTaskResponse](src/models/describe-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTasks(request: Tasks.ListTasksRequest, options?: RequestOptions): ApiPromise&lt;ListTasksResponse, Tasks.ListTasksError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Lists tasks in a workspace. To get complete details about a task, use DescribeTask.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.listTasks({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type ListTasksResponse
} catch (err) {
  // TODO: Handle 'err' of type Tasks.ListTasksError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks.listTasks({ workspaceName: "some example string" }).asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTasksResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.listTasks(request)`

- **OnSuccess**: <code>[ListTasksResponse](src/models/list-tasks-response.ts)</code>
- **OnError**: throws <code>[Tasks.ListTasksError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.listTasks(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTasksResponse, Tasks.ListTasksError&gt;</code>, with `result.value` of type <code>[ListTasksResponse](src/models/list-tasks-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateTask(request: Tasks.UpdateTaskRequest, options?: RequestOptions): ApiPromise&lt;UpdateTaskResponse, Tasks.UpdateTaskError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates an existing task in the specified workspace. Only the fields provided in the request are updated; fields not included in the request are preserved unchanged.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.tasks.updateTask({
    workspaceName: "some example string",
    taskName: "some example string",
  });
  // TODO: Handle 'response' of type UpdateTaskResponse
} catch (err) {
  // TODO: Handle 'err' of type Tasks.UpdateTaskError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.tasks
  .updateTask({ workspaceName: "some example string", taskName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateTaskResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |
| <code>taskName</code> | <code>string</code> | The name of the task to update. |
| <code>body?</code> | <code>[WorkspacesTasksRequestUpdateTask](src/models/workspaces-tasks-request-update-task.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.tasks.updateTask(request)`

- **OnSuccess**: <code>[UpdateTaskResponse](src/models/update-task-response.ts)</code>
- **OnError**: throws <code>[Tasks.UpdateTaskError](src/resources/tasks.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.tasks.updateTask(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateTaskResponse, Tasks.UpdateTaskError&gt;</code>, with `result.value` of type <code>[UpdateTaskResponse](src/models/update-task-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## TimeSeries

> Source: [TimeSeries](src/resources/time-series.ts)

<details>
<summary><code>associateTimeSeriesToAssetProperty(request: TimeSeries.AssociateTimeSeriesToAssetPropertyRequest, options?: RequestOptions): ApiPromise&lt;string, TimeSeries.AssociateTimeSeriesToAssetPropertyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Associates a time series (data stream) with an asset property.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.timeSeries.associateTimeSeriesToAssetProperty({
    alias: "some example string",
    assetId: "some example string",
    propertyId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type TimeSeries.AssociateTimeSeriesToAssetPropertyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.timeSeries
  .associateTimeSeriesToAssetProperty({
    alias: "some example string",
    assetId: "some example string",
    propertyId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>alias</code> | <code>string</code> | The alias that identifies the time series. |
| <code>assetId</code> | <code>string</code> | The ID of the asset in which the asset property was created. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>propertyId</code> | <code>string</code> | The ID of the asset property. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>body?</code> | <code>[TimeseriesAssociateRequest](src/models/timeseries-associate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.timeSeries.associateTimeSeriesToAssetProperty(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[TimeSeries.AssociateTimeSeriesToAssetPropertyError](src/resources/time-series.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.timeSeries.associateTimeSeriesToAssetProperty(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, TimeSeries.AssociateTimeSeriesToAssetPropertyError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteTimeSeries(request?: TimeSeries.DeleteTimeSeriesRequest, options?: RequestOptions): ApiPromise&lt;string, TimeSeries.DeleteTimeSeriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a time series (data stream). If you delete a time series that's associated with an asset property, the asset property still exists, but the time series will no longer be associated with this asset property. You can't delete a time series until all of its data segments have been deleted from session datasets. To identify a time series, do one of the following: If the time series isn't associated with an asset property, specify the alias of the time series. If the time series is associated with an asset property, specify one of the following: The alias of the time series. The assetId and propertyId that identifies the asset property.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.timeSeries.deleteTimeSeries();
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type TimeSeries.DeleteTimeSeriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.timeSeries.deleteTimeSeries().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>alias?</code> | <code>string</code> | The alias that identifies the time series. |
| <code>assetId?</code> | <code>string</code> | The ID of the asset in which the asset property was created. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>propertyId?</code> | <code>string</code> | The ID of the asset property. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>workspaceName?</code> | <code>string</code> | The name of the workspace. |
| <code>body?</code> | <code>[TimeseriesDeleteRequest](src/models/timeseries-delete-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.timeSeries.deleteTimeSeries(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[TimeSeries.DeleteTimeSeriesError](src/resources/time-series.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.timeSeries.deleteTimeSeries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, TimeSeries.DeleteTimeSeriesError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeTimeSeries(request?: TimeSeries.DescribeTimeSeriesRequest, options?: RequestOptions): ApiPromise&lt;DescribeTimeSeriesResponse, TimeSeries.DescribeTimeSeriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a time series (data stream). To identify a time series, do one of the following: If the time series isn't associated with an asset property, specify the alias of the time series. If the time series is associated with an asset property, specify one of the following: The alias of the time series. The assetId and propertyId that identifies the asset property.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.timeSeries.describeTimeSeries();
  // TODO: Handle 'response' of type DescribeTimeSeriesResponse
} catch (err) {
  // TODO: Handle 'err' of type TimeSeries.DescribeTimeSeriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.timeSeries.describeTimeSeries().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeTimeSeriesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>alias?</code> | <code>string</code> | The alias that identifies the time series. |
| <code>assetId?</code> | <code>string</code> | The ID of the asset in which the asset property was created. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>propertyId?</code> | <code>string</code> | The ID of the asset property. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>workspaceName?</code> | <code>string</code> | The name of the workspace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.timeSeries.describeTimeSeries(request)`

- **OnSuccess**: <code>[DescribeTimeSeriesResponse](src/models/describe-time-series-response.ts)</code>
- **OnError**: throws <code>[TimeSeries.DescribeTimeSeriesError](src/resources/time-series.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.timeSeries.describeTimeSeries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeTimeSeriesResponse, TimeSeries.DescribeTimeSeriesError&gt;</code>, with `result.value` of type <code>[DescribeTimeSeriesResponse](src/models/describe-time-series-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>disassociateTimeSeriesFromAssetProperty(request: TimeSeries.DisassociateTimeSeriesFromAssetPropertyRequest, options?: RequestOptions): ApiPromise&lt;string, TimeSeries.DisassociateTimeSeriesFromAssetPropertyError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Disassociates a time series (data stream) from an asset property.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.timeSeries.disassociateTimeSeriesFromAssetProperty({
    alias: "some example string",
    assetId: "some example string",
    propertyId: "some example string",
  });
  // TODO: Handle 'response' of type string
} catch (err) {
  // TODO: Handle 'err' of type TimeSeries.DisassociateTimeSeriesFromAssetPropertyError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.timeSeries
  .disassociateTimeSeriesFromAssetProperty({
    alias: "some example string",
    assetId: "some example string",
    propertyId: "some example string",
  })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type string
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>alias</code> | <code>string</code> | The alias that identifies the time series. |
| <code>assetId</code> | <code>string</code> | The ID of the asset in which the asset property was created. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>propertyId</code> | <code>string</code> | The ID of the asset property. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>body?</code> | <code>[TimeseriesDisassociateRequest](src/models/timeseries-disassociate-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.timeSeries.disassociateTimeSeriesFromAssetProperty(request)`

- **OnSuccess**: <code>string</code>
- **OnError**: throws <code>[TimeSeries.DisassociateTimeSeriesFromAssetPropertyError](src/resources/time-series.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.timeSeries.disassociateTimeSeriesFromAssetProperty(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;string, TimeSeries.DisassociateTimeSeriesFromAssetPropertyError&gt;</code>, with `result.value` of type <code>string</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listTimeSeries(request?: TimeSeries.ListTimeSeriesRequest, options?: RequestOptions): ApiPromise&lt;ListTimeSeriesResponse, TimeSeries.ListTimeSeriesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of time series (data streams).

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.timeSeries.listTimeSeries();
  // TODO: Handle 'response' of type ListTimeSeriesResponse
} catch (err) {
  // TODO: Handle 'err' of type TimeSeries.ListTimeSeriesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.timeSeries.listTimeSeries().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListTimeSeriesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. |
| <code>assetId?</code> | <code>string</code> | The ID of the asset in which the asset property was created. This can be either the actual ID in UUID format, or else externalId: followed by the external ID, if it has one. For more information, see Referencing objects with external IDs in the IoT SiteWise User Guide. |
| <code>aliasPrefix?</code> | <code>string</code> | The alias prefix of the time series. |
| <code>timeSeriesType?</code> | <code>[TimeSeriesType](src/models/time-series-type.ts)</code> | The type of the time series. The time series type can be one of the following values: ASSOCIATED – The time series is associated with an asset property. DISASSOCIATED – The time series isn't associated with any asset property. |
| <code>workspaceName?</code> | <code>string</code> | The name of the workspace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.timeSeries.listTimeSeries(request)`

- **OnSuccess**: <code>[ListTimeSeriesResponse](src/models/list-time-series-response.ts)</code>
- **OnError**: throws <code>[TimeSeries.ListTimeSeriesError](src/resources/time-series.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.timeSeries.listTimeSeries(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListTimeSeriesResponse, TimeSeries.ListTimeSeriesError&gt;</code>, with `result.value` of type <code>[ListTimeSeriesResponse](src/models/list-time-series-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

## Workspaces

> Source: [Workspaces](src/resources/workspaces.ts)

<details>
<summary><code>createWorkspace(request?: Workspaces.CreateWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;CreateWorkspaceResponse, Workspaces.CreateWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Creates a workspace in IoT SiteWise. A workspace isolates its resources, such as datasets, time series, pipelines, and tasks, and their data from other workspaces, and has its own quotas and throttling limits. You must specify an encryption configuration when you create a workspace. The operation returns immediately with the workspace in the CREATING state. Provisioning completes asynchronously, after which the workspace state is ACTIVE, or FAILED if provisioning doesn't complete.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.createWorkspace();
  // TODO: Handle 'response' of type CreateWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.CreateWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.createWorkspace().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type CreateWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>body?</code> | <code>[WorkspacesRequest](src/models/workspaces-request.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.createWorkspace(request)`

- **OnSuccess**: <code>[CreateWorkspaceResponse](src/models/create-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.CreateWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.createWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;CreateWorkspaceResponse, Workspaces.CreateWorkspaceError&gt;</code>, with `result.value` of type <code>[CreateWorkspaceResponse](src/models/create-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>deleteWorkspace(request: Workspaces.DeleteWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Deletes a workspace. Before you delete a workspace, you must delete all resources contained in or associated with the workspace, such as datasets, time series, pipelines, and tasks.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.deleteWorkspace({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type DeleteWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DeleteWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .deleteWorkspace({ workspaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DeleteWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace to delete. |
| <code>clientToken?</code> | <code>string</code> | A unique, case-sensitive identifier that you provide to ensure that the request is idempotent. If you retry a request that completed successfully using the same client token, the retry succeeds without performing any further actions. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.deleteWorkspace(request)`

- **OnSuccess**: <code>[DeleteWorkspaceResponse](src/models/delete-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DeleteWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.deleteWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DeleteWorkspaceResponse, Workspaces.DeleteWorkspaceError&gt;</code>, with `result.value` of type <code>[DeleteWorkspaceResponse](src/models/delete-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>describeWorkspace(request: Workspaces.DescribeWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;DescribeWorkspaceResponse, Workspaces.DescribeWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves information about a workspace.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.describeWorkspace({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type DescribeWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.DescribeWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .describeWorkspace({ workspaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type DescribeWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.describeWorkspace(request)`

- **OnSuccess**: <code>[DescribeWorkspaceResponse](src/models/describe-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.DescribeWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.describeWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;DescribeWorkspaceResponse, Workspaces.DescribeWorkspaceError&gt;</code>, with `result.value` of type <code>[DescribeWorkspaceResponse](src/models/describe-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>listWorkspaces(request?: Workspaces.ListWorkspacesRequest, options?: RequestOptions): ApiPromise&lt;ListWorkspacesResponse, Workspaces.ListWorkspacesError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Retrieves a paginated list of workspaces. Use the nextToken parameter to retrieve additional results.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.listWorkspaces();
  // TODO: Handle 'response' of type ListWorkspacesResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.ListWorkspacesError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces.listWorkspaces().asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type ListWorkspacesResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>nextToken?</code> | <code>string</code> | The token to be used for the next set of paginated results. |
| <code>maxResults?</code> | <code>number</code> | The maximum number of results to return for each paginated request. Default: 50. |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.listWorkspaces(request)`

- **OnSuccess**: <code>[ListWorkspacesResponse](src/models/list-workspaces-response.ts)</code>
- **OnError**: throws <code>[Workspaces.ListWorkspacesError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.listWorkspaces(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;ListWorkspacesResponse, Workspaces.ListWorkspacesError&gt;</code>, with `result.value` of type <code>[ListWorkspacesResponse](src/models/list-workspaces-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

<details>
<summary><code>updateWorkspace(request: Workspaces.UpdateWorkspaceRequest, options?: RequestOptions): ApiPromise&lt;UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError&gt;</code></summary>

<dl>
<dd>

### Description

<dl>
<dd>

Updates a workspace. You can update only workspaces in the ACTIVE or FAILED state. Fields that you omit from the request are left unchanged. To recover a workspace in the FAILED state, call this operation and supply its encryption configuration again.

</dd>
</dl>

### Direct Usage

<dl>
<dd>

```ts
try {
  const response = await client.workspaces.updateWorkspace({ workspaceName: "some example string" });
  // TODO: Handle 'response' of type UpdateWorkspaceResponse
} catch (err) {
  // TODO: Handle 'err' of type Workspaces.UpdateWorkspaceError, discriminated with 'err.payload.kind'
}
```

</dd>
</dl>

### Usage as ApiResult

<dl>
<dd>

```ts
const result = await client.workspaces
  .updateWorkspace({ workspaceName: "some example string" })
  .asApiResult();
// TODO: Use 'result.status' and 'result.headers' to read the raw response status and headers
if (result.ok) {
  // TODO: Use 'result.value' of type UpdateWorkspaceResponse
} else {
  // TODO: Handle 'result', discriminated with 'result.payload.kind'
}
```

</dd>
</dl>

### Parameters

<dl>
<dd>

| Name | Type | Description |
| --- | --- | --- |
| <code>workspaceName</code> | <code>string</code> | The name of the workspace to update. |
| <code>body?</code> | <code>[WorkspacesRequestUpdateWorkspace](src/models/workspaces-request-update-workspace.ts)</code> | - |

</dd>
</dl>

### Response

<dl>
<dd>

**Direct**: `await client.workspaces.updateWorkspace(request)`

- **OnSuccess**: <code>[UpdateWorkspaceResponse](src/models/update-workspace-response.ts)</code>
- **OnError**: throws <code>[Workspaces.UpdateWorkspaceError](src/resources/workspaces.ts)</code>, with `err.payload` discriminated on `kind`

**As ApiResult**: `await client.workspaces.updateWorkspace(request).asApiResult()`

- **OnSuccess**: <code>[ApiResult](src/core/api-promise.ts)&lt;UpdateWorkspaceResponse, Workspaces.UpdateWorkspaceError&gt;</code>, with `result.value` of type <code>[UpdateWorkspaceResponse](src/models/update-workspace-response.ts)</code>
- **OnError**: `result.payload` discriminated on `kind`, with `result.message`

**Thrown**: <code>[AmazonIotSitewiseError](src/core/errors.ts)</code> on any operational failure — a caller abort and a programmer error stay outside the family and reach you raw

</dd>
</dl>

</dd>
</dl>

</details>

