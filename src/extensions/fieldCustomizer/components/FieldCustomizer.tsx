import { Log } from '@microsoft/sp-core-library';
import * as React from 'react';

export interface IFieldCustomizerProps {
  text: string;
}

const LOG_SOURCE: string = 'FieldCustomizer';

export default class FieldCustomizer extends React.Component<IFieldCustomizerProps> {
  public componentDidMount(): void {
    Log.info(LOG_SOURCE, 'React Element: FieldCustomizer mounted');
  }

  public componentWillUnmount(): void {
    Log.info(LOG_SOURCE, 'React Element: FieldCustomizer unmounted');
  }

  private getStatusColor(status: string): string {

    switch (status) {

      case "Approved":
        return "#107C10";

      case "Rejected":
        return "#D13438";

      case "Pending":
        return "#FF8C00";

      case "In Progress":
        return "#0078D4";

      default:
        return "#605E5C";
    }
  }

  public render(): React.ReactElement<IFieldCustomizerProps> {
    return (
      <div
        style={{
          background: this.getStatusColor(this.props.text),
          color: "white",
          padding: "4px 12px",
          borderRadius: "20px",
          width: "fit-content",
          fontWeight: 600
        }}
      >
        {this.props.text}
      </div>
    );
  }
}
