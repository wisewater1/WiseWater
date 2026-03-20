package session

import (
	"encoding/json"
	"fmt"
	"sort"
	"sync"
	"time"
)

type FindingLocation struct {
	Latitude  float64 `json:"latitude"`
	Longitude float64 `json:"longitude"`
}

type Finding struct {
	ID        string           `json:"id"`
	Source    string           `json:"source"`
	Subject   string           `json:"subject"`
	Severity  string           `json:"severity"`
	Kind      string           `json:"kind"`
	Summary   string           `json:"summary"`
	Details   string           `json:"details"`
	FirstSeen time.Time        `json:"first_seen"`
	LastSeen  time.Time        `json:"last_seen"`
	Count     int              `json:"count"`
	Location  *FindingLocation `json:"location,omitempty"`
}

type Findings struct {
	sync.RWMutex
	items map[string]*Finding
}

func NewFindings() *Findings {
	return &Findings{
		items: make(map[string]*Finding),
	}
}

func FindingID(source, subject, kind string) string {
	return fmt.Sprintf("%s:%s:%s", source, subject, kind)
}

func (f *Findings) MarshalJSON() ([]byte, error) {
	return json.Marshal(struct {
		Items []Finding `json:"items"`
	}{
		Items: f.List(),
	})
}

func (f *Findings) AddOrUpdate(item Finding) Finding {
	f.Lock()
	defer f.Unlock()

	now := time.Now()
	if item.ID == "" {
		item.ID = FindingID(item.Source, item.Subject, item.Kind)
	}
	if item.FirstSeen.IsZero() {
		item.FirstSeen = now
	}
	item.LastSeen = now
	if item.Count == 0 {
		item.Count = 1
	}

	if existing, found := f.items[item.ID]; found {
		existing.Severity = item.Severity
		existing.Summary = item.Summary
		existing.Details = item.Details
		existing.Location = item.Location
		existing.LastSeen = now
		existing.Count++
		return *existing
	}

	cp := item
	f.items[item.ID] = &cp
	return cp
}

func (f *Findings) Clear() {
	f.Lock()
	defer f.Unlock()
	f.items = make(map[string]*Finding)
}

func (f *Findings) ClearSource(source string) {
	f.Lock()
	defer f.Unlock()
	for id, item := range f.items {
		if item.Source == source {
			delete(f.items, id)
		}
	}
}

func (f *Findings) List() []Finding {
	f.RLock()
	defer f.RUnlock()
	items := make([]Finding, 0, len(f.items))
	for _, item := range f.items {
		items = append(items, *item)
	}
	sort.Slice(items, func(i, j int) bool {
		if items[i].Severity == items[j].Severity {
			return items[i].LastSeen.After(items[j].LastSeen)
		}
		return items[i].Severity > items[j].Severity
	})
	return items
}
