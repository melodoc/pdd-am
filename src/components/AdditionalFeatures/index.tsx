import DataManagementPanel from "../DataManagementPanel";
import ClearErrors from "../ClearErrors";
import Rules from "../Rules";

type TProps = {
  onClearErrors: () => void;
};

function AdditionalFeatures({ onClearErrors }: Readonly<TProps>) {
  return (
    <>
      <DataManagementPanel />
      <ClearErrors onClearErrors={onClearErrors} />
      <Rules />
    </>
  );
}

export default AdditionalFeatures;
