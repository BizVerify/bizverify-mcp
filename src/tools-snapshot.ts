// AUTO-GENERATED from https://api.bizverify.co/mcp — do not edit by hand.
// Regenerate with: node scripts/gen-snapshot.mjs
// Used only as an offline fallback for tools/list; live calls always proxy
// to the hosted server.
import type { Tool } from "@modelcontextprotocol/sdk/types.js";

export const INSTRUCTIONS: string = "BizVerify provides business registration checks, company search and stored records. Coverage and pricing are public. Account and business operations require authentication. Verification, search and history consume credits.";

export const TOOLS_SNAPSHOT: Tool[] = [
  {
    "name": "get_config",
    "title": "Get Configuration",
    "description": "Returns public coverage, operation costs, free credits, package prices, features and documentation links. Free without authentication.",
    "inputSchema": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "type": "object",
      "properties": {}
    },
    "annotations": {
      "title": "Get Configuration",
      "readOnlyHint": true,
      "idempotentHint": true
    },
    "execution": {
      "taskSupport": "forbidden"
    }
  },
  {
    "name": "list_jurisdictions",
    "title": "List Jurisdictions",
    "description": "Lists jurisdiction codes, availability and supported operations, including quick and deep checks. Free without authentication.",
    "inputSchema": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "type": "object",
      "properties": {}
    },
    "annotations": {
      "title": "List Jurisdictions",
      "readOnlyHint": true,
      "idempotentHint": true
    },
    "execution": {
      "taskSupport": "forbidden"
    }
  },
  {
    "name": "verify_business",
    "title": "Verify Business",
    "description": "Checks one named business in a jurisdiction. A quick check costs 1 credit and reports registration, status and standing where available. A deep check costs 15 credits, or 25 with force_refresh, and can include officers, addresses, formation date and filing history. Where deep checks are unavailable, a quick result costs 1 credit. A pending response includes a job ID. Requires authentication. A confirmed no-match is billed. Inconclusive results, including ABSENCE_UNCONFIRMED, TOO_MANY_MATCHES and RECORD_DETAILS_UNAVAILABLE, are refunded.",
    "inputSchema": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "type": "object",
      "properties": {
        "entity_name": {
          "type": "string",
          "minLength": 1,
          "maxLength": 500,
          "description": "Business entity name to verify (must contain at least one letter or digit)"
        },
        "jurisdiction": {
          "type": "string",
          "minLength": 2,
          "maxLength": 100,
          "description": "Jurisdiction code or name (e.g., \"us-fl\", \"Florida\", \"FL\")"
        },
        "entity_type": {
          "description": "The type of business you expect. Only a business of this type is confirmed. One of another type with this name ends in a refunded ABSENCE_UNCONFIRMED that names the registered type.",
          "type": "string",
          "enum": [
            "llc",
            "corporation",
            "lp",
            "llp",
            "sole_proprietorship",
            "nonprofit",
            "general_partnership",
            "other"
          ]
        },
        "level": {
          "default": "quick",
          "description": "Verification tier: quick (1 credit, always available) or deep (15 credits, availability varies by jurisdiction)",
          "type": "string",
          "enum": [
            "quick",
            "deep"
          ]
        },
        "force_refresh": {
          "default": false,
          "description": "A fresh deep result costs 10 additional credits. This option has no effect on a quick check.",
          "type": "boolean"
        },
        "webhook_url": {
          "description": "URL to receive async results. Must be a publicly reachable http(s) URL.",
          "type": "string",
          "format": "uri"
        }
      },
      "required": [
        "entity_name",
        "jurisdiction"
      ]
    },
    "annotations": {
      "title": "Verify Business",
      "readOnlyHint": false,
      "destructiveHint": true,
      "openWorldHint": true,
      "idempotentHint": false
    },
    "execution": {
      "taskSupport": "forbidden"
    }
  },
  {
    "name": "search_entities",
    "title": "Search Entities",
    "description": "Finds candidate businesses matching a full or partial name. Results can include several companies. Requires authentication. Each jurisdiction searched costs 2 credits. Without a jurisdiction, every active jurisdiction that supports search is searched and charged: up to 28 jurisdictions, 56 credits.",
    "inputSchema": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "type": "object",
      "properties": {
        "query": {
          "type": "string",
          "minLength": 1,
          "maxLength": 500,
          "description": "Business name search query (must contain at least one letter or digit)"
        },
        "jurisdiction": {
          "description": "Jurisdiction code or name. An omitted jurisdiction includes all active jurisdictions with search support.",
          "type": "string",
          "minLength": 2,
          "maxLength": 100
        },
        "entity_type": {
          "description": "Optional entity type filter to narrow results",
          "type": "string",
          "enum": [
            "llc",
            "corporation",
            "lp",
            "llp",
            "sole_proprietorship",
            "nonprofit",
            "general_partnership",
            "other"
          ]
        },
        "limit": {
          "default": 50,
          "description": "Maximum number of results to return (1-200, default 50)",
          "type": "integer",
          "minimum": 1,
          "maximum": 200
        },
        "offset": {
          "default": 0,
          "description": "Number of results to skip for pagination (default 0)",
          "type": "integer",
          "minimum": 0,
          "maximum": 9007199254740991
        }
      },
      "required": [
        "query"
      ]
    },
    "annotations": {
      "title": "Search Entities",
      "readOnlyHint": false,
      "destructiveHint": true,
      "openWorldHint": true,
      "idempotentHint": false
    },
    "execution": {
      "taskSupport": "forbidden"
    }
  },
  {
    "name": "check_job_status",
    "title": "Check Job Status",
    "description": "Returns the progress of an asynchronous verification by job ID, including the completed result or failure details when available. Requires authentication. No credit charge.",
    "inputSchema": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "type": "object",
      "properties": {
        "job_id": {
          "type": "string",
          "format": "uuid",
          "pattern": "^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$",
          "description": "ID of a pending or completed verification job"
        }
      },
      "required": [
        "job_id"
      ]
    },
    "annotations": {
      "title": "Check Job Status",
      "readOnlyHint": true,
      "openWorldHint": true,
      "idempotentHint": true
    },
    "execution": {
      "taskSupport": "forbidden"
    }
  },
  {
    "name": "get_entity",
    "title": "Get Entity",
    "description": "Returns a stored business record by its BizVerify ID. Available fields include the registered name, jurisdiction, status, standing, type, formation date, registered agent and snapshot count. Requires authentication. No new verification or credit charge.",
    "inputSchema": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "pattern": "^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$",
          "description": "BizVerify ID of the stored business record"
        }
      },
      "required": [
        "entity_id"
      ]
    },
    "annotations": {
      "title": "Get Entity",
      "readOnlyHint": true,
      "idempotentHint": true
    },
    "execution": {
      "taskSupport": "forbidden"
    }
  },
  {
    "name": "get_entity_history",
    "title": "Get Entity History",
    "description": "Returns verification snapshots for a business, newest first, with names, dates and status. Requires authentication. Each successful call deducts 5 credits, including repeat calls.",
    "inputSchema": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "type": "object",
      "properties": {
        "entity_id": {
          "type": "string",
          "format": "uuid",
          "pattern": "^([0-9a-fA-F]{8}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{4}-[0-9a-fA-F]{12})$",
          "description": "Entity ID to retrieve history for"
        },
        "limit": {
          "default": 50,
          "description": "Maximum number of history snapshots to return (1-200, default 50)",
          "type": "integer",
          "minimum": 1,
          "maximum": 200
        },
        "offset": {
          "default": 0,
          "description": "Number of snapshots to skip for pagination (default 0)",
          "type": "integer",
          "minimum": 0,
          "maximum": 9007199254740991
        }
      },
      "required": [
        "entity_id"
      ]
    },
    "annotations": {
      "title": "Get Entity History",
      "readOnlyHint": false,
      "destructiveHint": true,
      "idempotentHint": false
    },
    "execution": {
      "taskSupport": "forbidden"
    }
  },
  {
    "name": "get_account",
    "title": "Get Account",
    "description": "Returns the signed-in account’s email, verification status, plan, balance, signup date, active key prefixes and revoked key count. No credit charge.",
    "inputSchema": {
      "$schema": "http://json-schema.org/draft-07/schema#",
      "type": "object",
      "properties": {}
    },
    "annotations": {
      "title": "Get Account",
      "readOnlyHint": true,
      "idempotentHint": true
    },
    "execution": {
      "taskSupport": "forbidden"
    }
  }
];
