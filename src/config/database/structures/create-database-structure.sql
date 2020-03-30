-- Database/Schema creation structure

-- ************************************** "user"

CREATE TABLE "users"
(
    "id"           integer NOT NULL,
    "name"         varchar(50) NOT NULL,
    "lastName"     varchar(50) NOT NULL,
    "creationDate" date NOT NULL,
    "active"       boolean NOT NULL,
    "password"     char(64) NOT NULL,
    "token"        text NOT NULL,
    CONSTRAINT "PK_user" PRIMARY KEY ( "id" )
);

-- ************************************** "organization"

CREATE TABLE "organization"
(
    "id"   integer NOT NULL,
    "name" varchar(50) NOT NULL,
    "icon" text NOT NULL,
    CONSTRAINT "PK_organization" PRIMARY KEY ( "id" )
);

-- ************************************** "project"

CREATE TABLE "project"
(
    "id"             integer NOT NULL,
    "organizationId" integer NOT NULL,
    "name"           varchar(50) NOT NULL,
    "gitRepo"        varchar(50) NOT NULL,
    "kind"           varchar(7) NOT NULL,
    "tecnology"      varchar(20) NOT NULL,
    CONSTRAINT "PK_project" PRIMARY KEY ( "id" ),
    CONSTRAINT "FK_30" FOREIGN KEY ( "organizationId" ) REFERENCES "organization" ( "id" )
);

CREATE INDEX "fkIdx_30" ON "project"
(
 "organizationId"
);

-- ************************************** "organizationMembers"

CREATE TABLE "organizationMembers"
(
    "id"             integer NOT NULL,
    "organizationId" integer NOT NULL,
    "userId"         integer NOT NULL,
    "role"           varchar(50) NOT NULL,
    CONSTRAINT "PK_organization_members" PRIMARY KEY ( "id" ),
    CONSTRAINT "FK_19" FOREIGN KEY ( "organizationId" ) REFERENCES "organization" ( "id" ),
    CONSTRAINT "FK_22" FOREIGN KEY ( "userId" ) REFERENCES "user" ( "id" )
);

CREATE INDEX "fkIdx_19" ON "organizationMembers"
(
    "organizationId"
);

CREATE INDEX "fkIdx_22" ON "organizationMembers"
(
    "userId"
);

-- ************************************** "environment"

CREATE TABLE "environment"
(
    "id"        integer NOT NULL,
    "projectId" integer NOT NULL,
    "name"      varchar(50) NOT NULL,
    "url"       text NOT NULL,
    "event"     varchar(12) NOT NULL,
    CONSTRAINT "PK_environment" PRIMARY KEY ( "id" ),
    CONSTRAINT "FK_39" FOREIGN KEY ( "projectId" ) REFERENCES "project" ( "id" )
);

CREATE INDEX "fkIdx_39" ON "environment" ("projectId");
