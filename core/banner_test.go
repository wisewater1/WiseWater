package core

import (
	"regexp"
	"testing"
)

func TestBannerName(t *testing.T) {
	if Name != "WiseWater" {
		t.Fatalf("expected '%s', got '%s'", "WiseWater", Name)
	}
}
func TestBannerWebsite(t *testing.T) {
	if Website != "https://bettercap.org/" {
		t.Fatalf("expected '%s', got '%s'", "https://bettercap.org/", Website)
	}
}

func TestBannerVersion(t *testing.T) {
	match, err := regexp.MatchString(`\d+.\d+`, Version)
	if err != nil {
		t.Fatalf("unable to perform regex on Version constant")
	}
	if !match {
		t.Fatalf("expected Version constant in format '%s', got '%s'", "X.X", Version)
	}
}

func TestBannerAuthor(t *testing.T) {
	if Author != "Simone 'evilsocket' Margaritelli" {
		t.Fatalf("expected '%s', got '%s'", "Simone 'evilsocket' Margaritelli", Author)
	}
}

func TestStartupBanner(t *testing.T) {
	banner := StartupBanner("WiseWater v2.41.5", "(built for windows amd64 with go1.24.11)")
	if banner == "" {
		t.Fatal("expected startup banner to be populated")
	}
	if !regexp.MustCompile(`WiseWater`).MatchString(banner) {
		t.Fatalf("expected startup banner to contain WiseWater, got %q", banner)
	}
}
