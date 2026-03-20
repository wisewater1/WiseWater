package session

import "testing"

func TestFindingsAddOrUpdate(t *testing.T) {
	store := NewFindings()

	first := store.AddOrUpdate(Finding{
		Source:   "wifi",
		Subject:  "aa:bb:cc:dd:ee:ff",
		Severity: "high",
		Kind:     "open-auth",
		Summary:  "Open network",
	})

	if first.ID == "" {
		t.Fatal("expected finding ID to be set")
	}
	if first.Count != 1 {
		t.Fatalf("expected count 1, got %d", first.Count)
	}

	second := store.AddOrUpdate(Finding{
		ID:       first.ID,
		Source:   "wifi",
		Subject:  "aa:bb:cc:dd:ee:ff",
		Severity: "high",
		Kind:     "open-auth",
		Summary:  "Open network",
		Details:  "still open",
	})

	if second.Count != 2 {
		t.Fatalf("expected count 2, got %d", second.Count)
	}

	items := store.List()
	if len(items) != 1 {
		t.Fatalf("expected 1 finding, got %d", len(items))
	}
}
