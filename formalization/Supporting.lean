import Std

theorem newCoverStrictlySmaller (outside removed added : Nat)
    (exchangeLeavesOne : added < removed) :
    outside + added < outside + removed := by
  omega

theorem coverExteriorThroughUnion {Exterior Core : Type}
    (adjacent : Exterior → Core → Prop) (cover : Core → Prop) :
    (∀ u v, adjacent u v → cover v) ↔
      (∀ v, (∃ u, adjacent u v) → cover v) := by
  constructor
  · intro h v ⟨u, huv⟩
    exact h u v huv
  · intro h u v huv
    exact h v ⟨u, huv⟩

#print axioms newCoverStrictlySmaller
#print axioms coverExteriorThroughUnion
