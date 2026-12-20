from datetime import datetime
from typing import Any, Literal
from pydantic import BaseModel, ConfigDict, Field, HttpUrl

class PublicModel(BaseModel):
    model_config = ConfigDict(extra="forbid", allow_inf_nan=False)

class Project(PublicModel):
    id: str
    name: str
    url: HttpUrl
    datasets: list[str] = Field(default_factory=list)

class Evidence(PublicModel):
    source: HttpUrl
    sha256: str = Field(pattern=r"^[a-f0-9]{64}$")
    retrieved_at: datetime

class Algorithm(PublicModel):
    slot: str = Field(pattern=r"^IL-\d{3}$")
    name: str
    group: str
    record_status: str
    activity: str

class Result(Algorithm):
    currency: str | None = None
    last_session: str | None = None
    return_pct: float | None = None
    day_return_pct: float | None = None
    note: str = "Catalog record only; not a current paper leaderboard."

class Forecast(PublicModel):
    forecast_id: str
    country_id: str
    target_year: int
    probability: float = Field(ge=0, le=1)
    baseline_probability: float = Field(ge=0, le=1)
    status: Literal["ISSUED_PROSPECTIVE_UNRESOLVED"]
    demonstrated_predictive_skill: Literal[False] = False

class Algorithms(PublicModel):
    evidence: Evidence
    total: int
    items: list[Algorithm]

class Results(PublicModel):
    evidence: Evidence
    item: Result

class Forecasts(PublicModel):
    evidence: Evidence
    manifest: Evidence
    total: int
    items: list[Forecast]

class Health(PublicModel):
    status: Literal["ok"] = "ok"
    version: str

class CaptureContext(PublicModel):
    primary_snapshot_published_on: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    historical_availability: None = None
    temporal_note: str = Field(min_length=1, max_length=500)

class LabourCaptureContext(PublicModel):
    primary_snapshot_checked_on: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    historical_availability: None = None
    temporal_note: str = Field(min_length=1, max_length=500)

class SmiSourceIndex(PublicModel):
    url: str = Field(pattern=r'^https://www\.mites\.gob\.es/')
    stated_updated_on: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    checked_on: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')

class SmiSourceTable(PublicModel):
    url: str = Field(pattern=r'^https://www\.mites\.gob\.es/')
    checked_on: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')

class SmiReuseNotice(PublicModel):
    organization: str = Field(min_length=1, max_length=200)
    attribution: str = Field(min_length=1, max_length=300)
    attribution_url: HttpUrl
    notice_url: HttpUrl

class SmiLegalPublication(PublicModel):
    observed_year: int = Field(ge=2018, le=2026)
    norm_id: str = Field(pattern=r'^BOE-A-\d{4}-\d+$')
    publication_date: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    effects_start: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    effects_end: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    official_url: str = Field(pattern=r'^https://www\.boe\.es/')

class SmiLegalExtension(PublicModel):
    norm_id: str = Field(pattern=r'^BOE-A-\d{4}-\d+$')
    publication_date: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    official_url: str = Field(pattern=r'^https://www\.boe\.es/')
    note: str = Field(min_length=1, max_length=500)

class SmiLegalCorrection(PublicModel):
    norm_id: str = Field(pattern=r'^BOE-A-\d{4}-\d+$')
    publication_date: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    official_url: str = Field(pattern=r'^https://www\.boe\.es/')

class SmiCaptureContext(PublicModel):
    schema_version: Literal["idealab.spain.minimum-wage.provenance.v1"] = Field(alias="schema")
    values_checked_on: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    legal_dates_checked_on: str = Field(pattern=r'^\d{4}-\d{2}-\d{2}$')
    source_index: SmiSourceIndex
    source_table: SmiSourceTable
    historical_availability: None
    temporal_note: str = Field(min_length=1, max_length=1500)
    legal_review: str = Field(min_length=1, max_length=1000)
    projection_note: str = Field(min_length=1, max_length=1000)
    reuse_notices: list[SmiReuseNotice] = Field(min_length=2, max_length=2)
    legal_publications: list[SmiLegalPublication] = Field(min_length=9, max_length=9)
    legal_extensions: list[SmiLegalExtension] = Field(min_length=1, max_length=1)
    legal_corrections: list[SmiLegalCorrection] = Field(min_length=1, max_length=1)

class DatasetRecords(PublicModel):
    dataset_id: str
    total: int = Field(ge=0)
    offset: int = Field(ge=0)
    limit: int = Field(ge=1, le=100)
    items: list[dict[str, Any]]
    sha256: str = Field(pattern=r'^[a-f0-9]{64}$')
    canonical_source: str | None = None
    scope: str | None = None
    quality: str | None = None
    capture_context: CaptureContext | LabourCaptureContext | SmiCaptureContext | None = None
    source_retrieved_at: str | None = None
    verified_at: datetime
    stale: bool
