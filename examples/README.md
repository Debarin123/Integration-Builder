# Example Integration Configurations

## Calendly Integration Setup

### Step 1: Create Integration

Replace `YOUR_CALENDLY_TOKEN_HERE` in `calendly-integration.json` with your actual Calendly API token.

Then run:
```bash
curl -X POST http://localhost:8080/api/integrations \
  -H "Content-Type: application/json" \
  -d @calendly-integration.json
```

### Step 2: Sync Users

```bash
curl -X POST http://localhost:8080/api/users/sync/calendly
```

### Step 3: View Users

```bash
curl http://localhost:8080/api/users/integration/calendly
```

## Dropbox Integration Example

```json
{
  "name": "dropbox",
  "baseUrl": "https://api.dropboxapi.com",
  "authType": "BEARER_TOKEN",
  "authConfig": "{\"token\": \"YOUR_DROPBOX_TOKEN\"}",
  "endpoints": [
    {
      "name": "List Users",
      "httpMethod": "POST",
      "path": "/2/team/members/list",
      "supportsPagination": true,
      "paginationType": "CURSOR",
      "requestBody": "{\"limit\": 100}",
      "fieldMappings": [
        {
          "apiField": "profile.team_member_id",
          "internalField": "userId",
          "dataType": "STRING"
        },
        {
          "apiField": "profile.email",
          "internalField": "email",
          "dataType": "STRING"
        },
        {
          "apiField": "profile.name.display_name",
          "internalField": "name",
          "dataType": "STRING"
        }
      ]
    }
  ]
}
```

## Getting API Tokens

### Calendly
1. Visit: https://calendly.com/integrations/api_webhooks
2. Click "Generate New Token"
3. Copy the Personal Access Token

### Dropbox
1. Visit: https://www.dropbox.com/developers/apps
2. Create a new app
3. Generate an access token

