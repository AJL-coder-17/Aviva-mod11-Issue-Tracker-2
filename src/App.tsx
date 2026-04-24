import React from "react";

// Define Issue type
type Issue = {
  id: number;
  status: string;
  owner: string;
  created: Date;
  effort: number;
  completionDate?: Date;
  title: string;
  priority: string;
};

// --------------------
// Helper Function
// --------------------
function formatDate(date: Date): string {
  return date.toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
  });
}

const borderedStyle: React.CSSProperties = {
  border: "1px solid silver",
  padding: 6,
};

const issueInputStyle: React.CSSProperties = {
  fontFamily: "inherit",
  fontSize: "1em",
  border: "3px solid teal",
  padding: "8px",
};

const issueFormStyle: React.CSSProperties = {
  display: "flex",
  flexWrap: "wrap",
  alignItems: "center",
  justifyContent: "center",
  gap: "12px",
};

const buttonStyle: React.CSSProperties = {
  backgroundColor: "teal",
  color: "white",
  border: "none",
  padding: "8px 16px",
  borderRadius: "4px",
  cursor: "pointer",
};

// --------------------
// IssueRow
// --------------------
class IssueRow extends React.Component<{
  issue: Issue;
  deleteIssue: (id: number) => void;
}> {
  render() {
    const { issue } = this.props;

    return (
      <tr>
        <td style={borderedStyle}>{issue.id}</td>
        <td style={borderedStyle}>{issue.status}</td>
        <td style={borderedStyle}>{issue.owner}</td>
        <td style={borderedStyle}>{formatDate(issue.created)}</td>
        <td style={borderedStyle}>{issue.effort}</td>
        <td style={borderedStyle}>
          {issue.completionDate ? formatDate(issue.completionDate) : ""}
        </td>
        <td style={borderedStyle}>{issue.title}</td>
        <td style={borderedStyle}>{issue.priority}</td>

        {/* Actions Column */}
        <td style={borderedStyle}>
          <button onClick={() => this.props.deleteIssue(issue.id)}>
            Delete
          </button>
        </td>
      </tr>
    );
  }
}

// --------------------
// IssueTable
// --------------------
class IssueTable extends React.Component<{
  issues: Issue[];
  deleteIssue: (id: number) => void;
}> {
  render() {
    const issueRows = this.props.issues.map((issue) => (
      <IssueRow
        key={issue.id}
        issue={issue}
        deleteIssue={this.props.deleteIssue}
      />
    ));

    return (
      <table style={{ borderCollapse: "collapse", width: "100%" }}>
        <thead>
          <tr>
            <th style={borderedStyle}>Id</th>
            <th style={borderedStyle}>Status</th>
            <th style={borderedStyle}>Owner</th>
            <th style={borderedStyle}>Created</th>
            <th style={borderedStyle}>Effort</th>
            <th style={borderedStyle}>Completion Date</th>
            <th style={borderedStyle}>Title</th>
            <th style={borderedStyle}>Priority</th>
            <th style={borderedStyle}>Actions</th>
          </tr>
        </thead>
        <tbody>{issueRows}</tbody>
      </table>
    );
  }
}

// --------------------
// IssueFilter
// --------------------
class IssueFilter extends React.Component {
  render() {
    return <div></div>;
  }
}

// --------------------
// IssueAdd
// --------------------
type IssueAddProps = {
  addIssue: (issue: Issue) => void;
};

type IssueAddState = {
  owner: string;
  title: string;
  effort: string;
  completionDate: string;
  priority: string;
};

class IssueAdd extends React.Component<IssueAddProps, IssueAddState> {
  constructor(props: IssueAddProps) {
    super(props);
    this.state = {
      owner: "",
      title: "",
      effort: "",
      completionDate: "",
      priority: "Low",
    };
  }

  handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    this.setState({ [name]: value } as Pick<
      IssueAddState,
      keyof IssueAddState
    >);
  };

  handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const completionDate = this.state.completionDate
      ? (() => {
          const [year, month, day] = this.state.completionDate
            .split("-")
            .map(Number);
          return new Date(year, month - 1, day);
        })()
      : undefined;

    const newIssue: Issue = {
      id: 0,
      status: "Open",
      owner: this.state.owner,
      created: new Date(),
      effort: Number(this.state.effort),
      completionDate,
      title: this.state.title,
      priority: this.state.priority,
    };

    this.props.addIssue(newIssue);
    this.setState({
      owner: "",
      title: "",
      effort: "",
      completionDate: "",
      priority: "Low",
    });
  };

  render() {
    return (
      <div style={{ border: "5px solid teal", padding: 15 }}>
        <form onSubmit={this.handleSubmit} style={issueFormStyle}>
          <input
            name="owner"
            placeholder="Owner"
            value={this.state.owner}
            style={issueInputStyle}
            onChange={this.handleChange}
            minLength={3}
            required
          />
          <input
            name="title"
            placeholder="Title"
            value={this.state.title}
            style={issueInputStyle}
            onChange={this.handleChange}
            minLength={5}
            required
          />
          <input
            name="effort"
            placeholder="Effort"
            value={this.state.effort}
            style={issueInputStyle}
            onChange={this.handleChange}
            type="number"
            min={1}
            required
          />
          <input
            name="completionDate"
            type="date"
            value={this.state.completionDate}
            style={issueInputStyle}
            onChange={this.handleChange}
          />

          <button type="submit" style={buttonStyle}>Add Issue</button>
        </form>
      </div>
    );
  }
}

// --------------------
// IssueList
// --------------------
type IssueListState = {
  issues: Issue[];
};

class IssueList extends React.Component<{}, IssueListState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      issues: [
        {
          id: 1,
          status: "Open",
          owner: "John",
          created: new Date("2016-08-15"),
          effort: 5,
          completionDate: undefined,
          title: "Error in console when clicking Add",
          priority: "High",
        },
        {
          id: 2,
          status: "Assigned",
          owner: "Emma",
          created: new Date("2016-08-16"),
          effort: 14,
          completionDate: new Date("2016-08-30"),
          title: "Missing bottom border on panel",
          priority: "Low",
        },
      ],
    };
  }

  addIssue = (issue: Issue) => {
    const newId = Math.max(...this.state.issues.map((i) => i.id)) + 1;
    const updatedIssue = { ...issue, id: newId };

    this.setState((prevState) => {
      const updatedIssues = [...prevState.issues, updatedIssue];
      console.log("[addIssue] Added issue and updated state:", {
        addedIssue: updatedIssue,
        previousCount: prevState.issues.length,
        newCount: updatedIssues.length,
      });
      return { issues: updatedIssues };
    });
  };
  deleteIssue = (id: number) => {
    this.setState((prevState) => {
      const updatedIssues = prevState.issues.filter((issue) => issue.id !== id);
      console.log("[deleteIssue] Removed issue and updated state:", {
        deletedIssueId: id,
        previousCount: prevState.issues.length,
        newCount: updatedIssues.length,
      });
      return { issues: updatedIssues };
    });
  };
  render() {
    return (
      <React.Fragment>
        <h1>Issue Tracker</h1>
        <IssueFilter />
        <hr />

        <p>Total Issues: {this.state.issues.length}</p>

        <IssueTable
          issues={this.state.issues}
          deleteIssue={this.deleteIssue}
        />

        <hr />

        <IssueAdd addIssue={this.addIssue} />
      </React.Fragment>
    );
  }
}

export default IssueList;